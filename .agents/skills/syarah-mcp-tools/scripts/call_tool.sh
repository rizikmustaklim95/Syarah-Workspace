#!/bin/bash
# Syarah MCP Tool Caller
# Usage: ./call_tool.sh <session_id> <tool_name> '<json_args>'
#
# Examples:
#   ./call_tool.sh "abc123" "code_list_repos" '{}'
#   ./call_tool.sh "abc123" "code_search" '{"query":"banner","repo":"syarah"}'
#   ./call_tool.sh "abc123" "code_read_file" '{"repo":"syarah","path":"dashboard/controllers/SiteController.php"}'

SESSION_ID="$1"
TOOL_NAME="$2"
ARGS="$3"

if [ -z "$SESSION_ID" ] || [ -z "$TOOL_NAME" ] || [ -z "$ARGS" ]; then
  echo "Usage: $0 <session_id> <tool_name> '<json_args>'"
  echo ""
  echo "To get a session_id, run init_session.sh first."
  exit 1
fi

curl -s \
  -H "Authorization: Bearer sy-mcp-2026-secret" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -H "mcp-session-id: ${SESSION_ID}" \
  -d "{\"jsonrpc\":\"2.0\",\"method\":\"tools/call\",\"id\":$RANDOM,\"params\":{\"name\":\"${TOOL_NAME}\",\"arguments\":${ARGS}}}" \
  https://mcp.syarahservices.com/mcp 2>/dev/null | grep "^data:" | sed 's/^data: //'
