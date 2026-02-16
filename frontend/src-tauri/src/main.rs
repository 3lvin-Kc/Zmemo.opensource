// Prevents additional console window on Windows in release
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::process::{Command, Stdio};
use std::sync::Mutex;
use tauri::{State, Manager};
use serde::{Deserialize, Serialize};

const BACKEND_URL: &str = "http://127.0.0.1:8765";

struct AppState {
    backend_started: Mutex<bool>,
}

#[derive(Serialize, Deserialize)]
struct SearchQuery {
    query: String,
    filters: Option<serde_json::Value>,
    limit: Option<usize>,
}

// ── thin helpers ─────────────────────────────────────────────────────────────

async fn backend_get(path: &str) -> Result<String, String> {
    let url = format!("{}{}", BACKEND_URL, path);
    let resp = reqwest::Client::new()
        .get(&url)
        .send()
        .await
        .map_err(|e| e.to_string())?;
    resp.text().await.map_err(|e| e.to_string())
}

async fn backend_post(path: &str, body: Option<serde_json::Value>) -> Result<String, String> {
    let client = reqwest::Client::new();
    let url = format!("{}{}", BACKEND_URL, path);
    let req = match body {
        Some(b) => client.post(&url).json(&b),
        None    => client.post(&url),
    };
    req.send().await.map_err(|e| e.to_string())?
       .text().await.map_err(|e| e.to_string())
}

async fn backend_delete(path: &str) -> Result<String, String> {
    let url = format!("{}{}", BACKEND_URL, path);
    reqwest::Client::new()
        .delete(&url)
        .send()
        .await
        .map_err(|e| e.to_string())?
        .text().await.map_err(|e| e.to_string())
}

// ── Tauri commands ────────────────────────────────────────────────────────────

#[tauri::command]
async fn start_backend(state: State<'_, AppState>) -> Result<String, String> {
    // First check if backend is already running by making a simple request
    if backend_get("/stats").await.is_ok() {
        // Mark as started
        let mut started = state.backend_started.lock().unwrap();
        *started = true;
        return Ok("Backend already running".to_string());
    }

    // Check if already marked as started
    {
        let started = state.backend_started.lock().unwrap();
        if *started {
            return Ok("Backend already running".to_string());
        }
    }

    // Try to start the backend
    let result = Command::new("python")
        .args(["-m", "uvicorn", "main:app",
               "--host", "127.0.0.1", "--port", "8765"])
        .current_dir(std::env::current_dir().unwrap().join("backend"))
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .spawn();

    match result {
        Ok(_) => {
            let mut started = state.backend_started.lock().unwrap();
            *started = true;
            Ok("Backend started".to_string())
        }
        Err(e) => {
            // Check if backend is running after failed start attempt
            if backend_get("/stats").await.is_ok() {
                let mut started = state.backend_started.lock().unwrap();
                *started = true;
                Ok("Backend already running".to_string())
            } else {
                Err(format!("Failed to start backend: {}", e))
            }
        }
    }
}

#[tauri::command]
async fn search_emails(query: SearchQuery) -> Result<String, String> {
    backend_post("/search", Some(serde_json::to_value(query).unwrap())).await
}

#[tauri::command]
async fn start_sync() -> Result<String, String> {
    backend_post("/sync/start", None).await
}

#[tauri::command]
async fn get_sync_status() -> Result<String, String> {
    backend_get("/sync/status").await
}

#[tauri::command]
async fn connect_gmail() -> Result<String, String> {
    backend_post("/auth/connect", None).await
}

#[tauri::command]
async fn disconnect_gmail() -> Result<String, String> {
    backend_post("/auth/disconnect", None).await
}

#[tauri::command]
async fn delete_local_data() -> Result<String, String> {
    backend_delete("/data/delete").await
}

#[tauri::command]
async fn get_stats() -> Result<String, String> {
    backend_get("/stats").await
}

// ── Item 5: auto-sync schedule controls ──────────────────────────────────────

#[tauri::command]
async fn set_auto_sync_interval(minutes: u32) -> Result<String, String> {
    backend_post(
        "/sync/schedule",
        Some(serde_json::json!({ "interval_minutes": minutes })),
    ).await
}

#[tauri::command]
async fn get_thread(thread_id: String) -> Result<String, String> {
    backend_get(&format!("/thread/{}", thread_id)).await
}

// ── main ─────────────────────────────────────────────────────────────────────

fn main() {
    tauri::Builder::default()
        .manage(AppState {
            backend_started: Mutex::new(false),
        })
        .invoke_handler(tauri::generate_handler![
            start_backend,
            search_emails,
            start_sync,
            get_sync_status,
            connect_gmail,
            disconnect_gmail,
            delete_local_data,
            get_stats,
            set_auto_sync_interval,
            get_thread,
        ])
        // ── Item 4: Tauri built-in updater ─────────────────────────────
        .setup(|app| {
            let handle = app.handle();
            // Check for updates in the background at startup
            tauri::async_runtime::spawn(async move {
                if let Ok(update) = handle.updater().check().await {
                    if update.is_update_available() {
                        println!("[Updater] New version available: {}", update.latest_version());
                        // Emit event to frontend so it can show an update banner
                        handle
                            .emit_all("update-available", update.latest_version())
                            .ok();
                    }
                }
            });
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}