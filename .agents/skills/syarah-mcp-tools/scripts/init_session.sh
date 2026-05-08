#!/bin/bash
# Initialize a new MCP session and print the session ID
# Usage: ./init_session.sh

RESPONSE=$(curl -v -s \
  -H "Authorization: Bearer sy-mcp-2026-secret" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","method":"initialize","id":1,"params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"antigravity","version":"1.0"}}}' \
  https://mcp.syarahservices.com/mcp 2>&1)

SESSION_ID=$(echo "$RESPONSE" | grep -i "mcp-session-id:" | sed 's/.*mcp-session-id: //' | tr -d '[:space:]')

if [ -n "$SESSION_ID" ]; then
  echo "Session initialized successfully!"
  echo "SESSION_ID=$SESSION_ID"
  echo ""
  echo "Use this session ID with call_tool.sh:"
  echo "  ./call_tool.sh \"$SESSION_ID\" \"code_list_repos\" '{}'"
else
  echo "Failed to initialize session. Full response:"
  echo "$RESPONSE"
  exit 1
fi
