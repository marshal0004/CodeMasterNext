mod device_code_auth;
mod pkce;
mod server;

pub use device_code_auth::DeviceCode;
pub use device_code_auth::complete_device_code_login;
pub use device_code_auth::request_device_code;
pub use device_code_auth::run_device_code_login;
pub use server::LoginServer;
pub use server::ServerOptions;
pub use server::ShutdownHandle;
pub use server::run_login_server;

// Re-export commonly used auth types and helpers from codemasternext-core for compatibility
pub use codemasternext_app_server_protocol::AuthMode;
pub use codemasternext_core::AuthManager;
pub use codemasternext_core::CodexAuth;
pub use codemasternext_core::auth::AuthDotJson;
pub use codemasternext_core::auth::CLIENT_ID;
pub use codemasternext_core::auth::CODEX_API_KEY_ENV_VAR;
pub use codemasternext_core::auth::OPENAI_API_KEY_ENV_VAR;
pub use codemasternext_core::auth::login_with_api_key;
pub use codemasternext_core::auth::logout;
pub use codemasternext_core::auth::save_auth;
pub use codemasternext_core::token_data::TokenData;
