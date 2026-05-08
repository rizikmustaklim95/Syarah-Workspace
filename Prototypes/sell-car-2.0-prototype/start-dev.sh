#!/bin/bash
export PATH="/usr/local/bin:$PATH"
cd "$(dirname "$0")/prototype"
exec npx vite --port 5173
