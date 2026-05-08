---
name: syarah-mcp-tools
description: How to access Syarah MCP server tools (code search, file read, git log, databases, Jira, etc.) when built-in MCP functions only support list_resources/read_resource
---

# Syarah MCP Tools — Workaround via curl

## Problem

The MCP config at `~/.gemini/antigravity/mcp_config.json` defines the `syarah-mcp` server:

```json
{
  "mcpServers": {
    "syarah-mcp": {
      "serverUrl": "https://mcp.syarahservices.com/mcp",
      "headers": {
        "Authorization": "Bearer sy-mcp-ce8de364677f16e2e2f47dff316bfe7ba28ee860"
      }
    }
  }
}
```

The built-in `list_resources` and `read_resource` won't work because **this MCP server exposes tools, not resources**. You need to call tools via curl using the MCP Streamable HTTP transport protocol.

## Step 1: Initialize a Session

Every interaction requires a **session**. Initialize one first:

```bash
curl -v -s \
  -H "Authorization: Bearer sy-mcp-ce8de364677f16e2e2f47dff316bfe7ba28ee860" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","method":"initialize","id":1,"params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"antigravity","version":"1.0"}}}' \
  https://mcp.syarahservices.com/mcp 2>&1
```

Look for the **`mcp-session-id`** in the response headers. You'll need this for all subsequent calls. Example: `mcp-session-id: cccc72f994214fbaa00dea9da807f2bd`

## Step 2: Use the Helper Script

Create/use the helper script at `/tmp/syarah_mcp_call.sh`:

```bash
#!/bin/bash
# Usage: /tmp/syarah_mcp_call.sh <session_id> <tool_name> '<json_args>'
SESSION_ID="$1"
TOOL_NAME="$2"
ARGS="$3"

curl -s \
  -H "Authorization: Bearer sy-mcp-ce8de364677f16e2e2f47dff316bfe7ba28ee860" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -H "mcp-session-id: ${SESSION_ID}" \
  -d "{\"jsonrpc\":\"2.0\",\"method\":\"tools/call\",\"id\":$RANDOM,\"params\":{\"name\":\"${TOOL_NAME}\",\"arguments\":${ARGS}}}" \
  https://mcp.syarahservices.com/mcp 2>/dev/null | grep "^data:" | sed 's/^data: //'
```

Make it executable: `chmod +x /tmp/syarah_mcp_call.sh`

> **Important**: Run all commands with `Cwd` set to `/Users/mac/Documents/Syarah Workspace` (a valid workspace path).

## Step 3: List Available Tools

```bash
# Get tool catalog (do this once per session)
curl -s \
  -H "Authorization: Bearer sy-mcp-ce8de364677f16e2e2f47dff316bfe7ba28ee860" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -H "mcp-session-id: YOUR_SESSION_ID" \
  -d '{"jsonrpc":"2.0","method":"tools/list","id":2}' \
  https://mcp.syarahservices.com/mcp 2>/dev/null | grep "^data:" | sed 's/^data: //'
```

---

## Available Tools Reference

### Code Tools (Most Used)

| Tool | Description | Required Args | Optional Args |
|------|-------------|---------------|---------------|
| `code_list_repos` | List all repos | *none* | — |
| `code_list_files` | List files in a repo path | `repo` | `path` (default: root) |
| `code_read_file` | Read file contents | `repo`, `path` | — |
| `code_search` | Search code across a repo | `query`, `repo` | `glob` (filter files), `max_results` (default: 50) |
| `code_git_log` | Git commit history | `repo` | `path`, `days` (default: 7), `max_count` (default: 30) |
| `code_git_blame` | Git blame per line | `repo`, `path` | — |

### Available Repos

| Repo | Branch | Description |
|------|--------|-------------|
| `syarah` | master | Main Yii2 backend (dashboard, api, console, common) |
| `syarah_react` | master | React frontend (website) |
| `syarah-kmp` | main | Kotlin Multiplatform (mobile apps) |
| `syarah-sales` | master | Sales platform |
| `syarah_sourcing` | master | Car sourcing system |
| `syarahconnector` | master | Integration connectors |
| `devops` | master | DevOps configs & scripts |

### Key Paths in `syarah` Repo

| Path | What It Contains |
|------|-----------------|
| `dashboard/controllers/` | Admin panel (Tahakum) controllers |
| `dashboard/views/` | Admin panel views/templates |
| `dashboard/config/main.php` | Admin routing config |
| `api/modules/syarah/v1/controllers/` | newapi controllers (app & website consume these) |
| `common/models/` | Shared data models |
| `console/controllers/crons/` | Background scheduled jobs |
| `rest/versions/` | Legacy REST API versions |

### Database Tools (MongoDB)

| Tool | Description | Required Args |
|------|-------------|---------------|
| `mongo_microservices_databases` | List all MongoDB databases | *none* |
| `mongo_microservices_collections` | List collections in a DB | `database` |
| `mongo_microservices_query` | Query a collection | `database`, `collection` |
| `mongo_microservices_count` | Count documents | `database`, `collection` |

Available databases: `notificationservice`, `erp_leads_service`, `insurance`, `esignature_service_db`, `shortnerservice`, `servicesdashboard`

### Integration Tools (Fallback APIs)

| Tool | Description | Required Args |
|------|-------------|---------------|
| `jira_proxy_api` | Jira REST API proxy | `method`, `path` |
| `bitbucket_proxy_api` | Bitbucket REST API proxy | `method`, `path` |
| `sentry_proxy_api` | Sentry REST API proxy | `method`, `path` |
| `datadog_proxy_api` | Datadog REST API proxy | `method`, `path` |
| `cloudflare_proxy_api` | Cloudflare REST API proxy | `method`, `path` |

---

## Usage Examples

### List all repos
```bash
/tmp/syarah_mcp_call.sh "SESSION_ID" "code_list_repos" '{}'
```

### List files in a directory
```bash
/tmp/syarah_mcp_call.sh "SESSION_ID" "code_list_files" '{"repo":"syarah","path":"dashboard/controllers"}'
```

### Read a file
```bash
/tmp/syarah_mcp_call.sh "SESSION_ID" "code_read_file" '{"repo":"syarah","path":"dashboard/controllers/MarketingThemeCampaignController.php"}'
```

### Search code
```bash
# Search for "banner" in controller files
/tmp/syarah_mcp_call.sh "SESSION_ID" "code_search" '{"query":"banner","repo":"syarah","glob":"*Controller*","max_results":30}'

# Search across entire repo
/tmp/syarah_mcp_call.sh "SESSION_ID" "code_search" '{"query":"marketing","repo":"syarah","max_results":50}'
```

### Git log
```bash
/tmp/syarah_mcp_call.sh "SESSION_ID" "code_git_log" '{"repo":"syarah","days":30,"max_count":20}'
```

### Query MongoDB
```bash
/tmp/syarah_mcp_call.sh "SESSION_ID" "mongo_microservices_query" '{"database":"notificationservice","collection":"notifications_log","limit":5}'
```

### Jira API
```bash
/tmp/syarah_mcp_call.sh "SESSION_ID" "jira_proxy_api" '{"method":"GET","path":"/rest/api/3/issue/CP-1234"}'
```

---

## Troubleshooting

| Error | Fix |
|-------|-----|
| `Missing session ID` | Run Step 1 to initialize a session |
| `Not Acceptable: Client must accept both application/json and text/event-stream` | Add both Accept headers |
| Session expired / no response | Re-run Step 1 for a new session |
| `repo 'X' not found` | Use `code_list_repos` to check exact repo names |
| Empty results from `code_search` | Try different `glob` patterns or remove glob to search all files |

## Important Notes

1. **Sessions may expire** — if you get errors, create a new session (Step 1)
2. **Always run commands from a valid workspace** — use `Cwd: /Users/mac/Documents/Syarah Workspace`
3. **The helper script must exist** — recreate `/tmp/syarah_mcp_call.sh` if it was cleaned up
4. **Glob patterns** in `code_search` match against the full file path within the repo (e.g., `*Controller*` matches any file with "Controller" in the name)
5. **Output is truncated** for large responses — check `command_status` with sufficient `OutputCharacterCount`
