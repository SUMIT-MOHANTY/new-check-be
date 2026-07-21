#!/usr/bin/env bash
set -euo pipefail

# Activate virtual environment if present
if [[ -f "/workspace/venv/bin/activate" ]]; then
    source "/workspace/venv/bin/activate"
fi

# Install dependencies (noop if already satisfied)
pip install -r "/workspace/requirements.txt"

# Apply migrations to ensure the test DB schema is uptodate
python "/workspace/manage.py" migrate --noinput

# Run Django's test suite (including API integration tests)
python "/workspace/manage.py" test

