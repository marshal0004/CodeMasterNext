from __future__ import annotations

import os
from pathlib import Path

PACKAGE_NAME = "codemasternext-cli-bin"


def bundled_codemasternext_path() -> Path:
    exe = "codemasternext.exe" if os.name == "nt" else "codemasternext"
    path = Path(__file__).resolve().parent / "bin" / exe
    if not path.is_file():
        raise FileNotFoundError(
            f"{PACKAGE_NAME} is installed but missing its packaged codemasternext binary at {path}"
        )
    return path


__all__ = ["PACKAGE_NAME", "bundled_codemasternext_path"]
