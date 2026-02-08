from pathlib import Path

# --------------------------------------------------
# Package base directory
# --------------------------------------------------
BASE_DIR = Path(__file__).resolve().parent

# --------------------------------------------------
# Data directory (package-relative, safe everywhere)
# --------------------------------------------------
DATA_PATH = BASE_DIR / "data"

# --------------------------------------------------
# Feature flags
# --------------------------------------------------
ENABLE_INDIA_ADDON = True
