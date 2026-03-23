#[cfg(not(unix))]
fn main() {
    eprintln!("codemasternext-execve-wrapper is only implemented for UNIX");
    std::process::exit(1);
}

#[cfg(unix)]
pub use codemasternext_shell_escalation::main_execve_wrapper as main;
