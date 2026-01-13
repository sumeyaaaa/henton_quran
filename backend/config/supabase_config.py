from dotenv import load_dotenv
import os
from pathlib import Path
from supabase import Client, create_client

# Get the backend directory path (parent of config folder)
backend_dir = Path(__file__).parent.parent
env_path = backend_dir / ".env"

# Load environment variables from .env file
load_dotenv(dotenv_path=env_path)

# Get Supabase credentials from environment
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

# Debug: Print what we got (first 30 chars only for security)
print(f"DEBUG - .env file path: {env_path}")
print(f"DEBUG - .env file exists: {env_path.exists()}")
print(f"DEBUG - SUPABASE_URL: {SUPABASE_URL[:30] if SUPABASE_URL else 'None'}...")
print(f"DEBUG - SUPABASE_KEY length: {len(SUPABASE_KEY) if SUPABASE_KEY else 0}")
print(f"DEBUG - SUPABASE_KEY starts with: {SUPABASE_KEY[:10] if SUPABASE_KEY else 'None'}...")

# Validate that credentials exist
if not SUPABASE_URL:
    raise ValueError("SUPABASE_URL is not set in .env file. Please check your .env file.")
if not SUPABASE_KEY:
    raise ValueError("SUPABASE_KEY is not set in .env file. Please check your .env file.")

# Check for common issues
if SUPABASE_URL.startswith('"') or SUPABASE_URL.startswith("'"):
    raise ValueError("SUPABASE_URL has quotes - remove them from .env file")
if SUPABASE_KEY.startswith('"') or SUPABASE_KEY.startswith("'"):
    raise ValueError("SUPABASE_KEY has quotes - remove them from .env file")

# Strip any whitespace
SUPABASE_URL = SUPABASE_URL.strip()
SUPABASE_KEY = SUPABASE_KEY.strip()

# Create and export Supabase client
try:
    supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)
    print("✓ Supabase client created successfully")
except Exception as e:
    print(f"✗ Failed to create Supabase client: {str(e)}")
    raise
