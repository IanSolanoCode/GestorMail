// Punto de entrada de la aplicación Tauri v2 (lado Rust).
// Aquí solo se inicializan los plugins necesarios; la lógica vive en JavaScript.

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_sql::Builder::default().build())
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
