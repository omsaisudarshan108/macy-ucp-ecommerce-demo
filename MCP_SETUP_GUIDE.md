# MCP Server Setup Guide for UCP E-Commerce Project

## What's Been Configured

Your project now has **8 popular MCP servers** configured in [.mcp.json](.mcp.json):

### 1. GitHub Integration
- **Purpose**: Code reviews, PR management, issue tracking
- **Free Tier**: Yes
- **Setup Required**: OAuth authentication on first use
- **Usage**: Ask Claude to create issues, review PRs, check repository status

### 2. Sentry
- **Purpose**: Error monitoring and debugging
- **Free Tier**: Yes (5,000 errors/month)
- **Setup Required**: Sign up at sentry.io, authenticate via OAuth
- **Usage**: "Show me recent errors in production", "What's the error rate?"

### 3. Filesystem
- **Purpose**: Direct file access within your project
- **Free Tier**: Yes (local)
- **Setup Required**: None - already configured for `/Users/Shannanigans/ucp-samples`
- **Usage**: Claude can read/write files directly without tool calls

### 4. PostgreSQL
- **Purpose**: Database queries
- **Free Tier**: Yes (self-hosted or Railway/Render free tier)
- **Setup Required**: Set `POSTGRES_CONNECTION_STRING` in environment
- **Usage**: "Query the users table", "Show me database schema"

### 5. Brave Search
- **Purpose**: Web search for current information
- **Free Tier**: Yes (2,000 queries/month)
- **Setup Required**: Get free API key at https://brave.com/search/api/
- **Usage**: "Search for React 18 best practices", "Find latest FastAPI docs"

### 6. Fetch
- **Purpose**: Fetch and process web content
- **Free Tier**: Yes (local)
- **Setup Required**: None
- **Usage**: "Fetch content from this URL", "Scrape this webpage"

### 7. SQLite
- **Purpose**: Query your UCP e-commerce database
- **Free Tier**: Yes (local)
- **Setup Required**: None - already pointed to `/tmp/ucp_macys/products.db`
- **Usage**: "Show me all products in Women's Clothing", "What's the total inventory value?"

### 8. Memory
- **Purpose**: Persistent memory across conversations
- **Free Tier**: Yes (local)
- **Setup Required**: None
- **Usage**: Claude remembers context between sessions

---

## Quick Start

### Step 1: Restart Claude Code

For the MCP servers to be loaded, restart your Claude Code session:

1. Exit current session (if in terminal: Ctrl+C or type `/exit`)
2. Restart Claude Code
3. You'll be prompted to approve the project-scoped MCP servers

### Step 2: Check MCP Status

Within Claude Code, type:
```
/mcp
```

This will show all available MCP servers and their status.

### Step 3: Authenticate Services (Optional)

For GitHub and Sentry, authenticate when prompted:
1. Type `/mcp`
2. Select the service to authenticate
3. Follow the browser prompt to authorize

### Step 4: Set Environment Variables (Optional)

For services that need API keys, add to your shell profile:

**For Zsh (default on macOS):**
```bash
# Edit ~/.zshrc
nano ~/.zshrc

# Add these lines:
export BRAVE_API_KEY="your-brave-api-key"
export POSTGRES_CONNECTION_STRING="postgresql://..."

# Save and reload
source ~/.zshrc
```

**For Bash:**
```bash
# Edit ~/.bash_profile
nano ~/.bash_profile

# Add the same export statements
# Save and reload
source ~/.bash_profile
```

---

## Usage Examples

### GitHub Integration

```
You: "Show me open pull requests in this repository"
You: "Create a new issue for the deployment bug we discussed"
You: "Review PR #123 and suggest improvements"
```

### SQLite Database

```
You: "How many products do we have in each category?"
You: "Show me the 5 most expensive products"
You: "What's the average price of items in the Jewelry category?"
```

### Brave Search

```
You: "Search for the latest React 18.3 features"
You: "Find current best practices for FastAPI CORS configuration"
You: "What are the top e-commerce UI trends in 2026?"
```

### Sentry Error Monitoring

```
You: "What are the most common errors in production?"
You: "Show me errors from the last 24 hours"
You: "Analyze the stack trace for error ID abc123"
```

### Filesystem Direct Access

```
You: "Read all TypeScript files in the frontend/src directory"
You: "Update the README with deployment instructions"
You: "Find all TODO comments in the codebase"
```

---

## Getting Free API Keys

### Brave Search API (Recommended)
1. Go to https://brave.com/search/api/
2. Sign up for free tier (2,000 queries/month)
3. Copy your API key
4. Add to environment: `export BRAVE_API_KEY="your-key"`

### Sentry (Recommended)
1. Go to https://sentry.io/signup/
2. Create free account (5,000 errors/month)
3. Create new project
4. Authenticate via OAuth when prompted in Claude Code

### GitHub
1. Already available if you have a GitHub account
2. Authenticate via OAuth when prompted
3. Optional: Create Personal Access Token for higher rate limits

---

## Advanced Configuration

### Add More MCP Servers

Edit [.mcp.json](.mcp.json) to add additional servers:

```json
{
  "mcpServers": {
    "your-new-server": {
      "type": "http",
      "url": "https://api.example.com/mcp",
      "headers": {
        "Authorization": "Bearer ${YOUR_API_KEY}"
      }
    }
  }
}
```

### Popular Additional Servers

**Notion** (Knowledge Base):
```json
"notion": {
  "type": "http",
  "url": "https://mcp.notion.com/mcp",
  "description": "Access your Notion workspace"
}
```

**Stripe** (Payments):
```json
"stripe": {
  "type": "http",
  "url": "https://mcp.stripe.com",
  "description": "Payment processing integration"
}
```

**Slack** (Messaging):
```json
"slack": {
  "type": "stdio",
  "command": "npx",
  "args": ["-y", "@modelcontextprotocol/server-slack"],
  "env": {
    "SLACK_BOT_TOKEN": "${SLACK_BOT_TOKEN}"
  }
}
```

---

## Troubleshooting

### MCP Servers Not Loading

1. Check `.mcp.json` syntax is valid JSON
2. Restart Claude Code completely
3. Type `/mcp` to see server status

### Authentication Failing

1. Type `/mcp`
2. Select "Authenticate" for the failing service
3. Ensure you have a valid account for that service
4. Check browser isn't blocking pop-ups

### Environment Variables Not Working

1. Ensure variables are exported in your shell profile
2. Restart your terminal
3. Verify with: `echo $BRAVE_API_KEY`
4. Restart Claude Code after setting variables

### SQLite Database Not Found

1. Check database exists: `ls -la /tmp/ucp_macys/products.db`
2. If missing, reinitialize:
   ```bash
   cd rest/python/server
   python import_csv.py \
     --products_db_path=/tmp/ucp_macys/products.db \
     --transactions_db_path=/tmp/ucp_macys/transactions.db \
     --data_dir=../test_data/macys_store
   ```

---

## Security Best Practices

### Do NOT Commit Secrets

1. Never commit API keys to `.mcp.json`
2. Use environment variables: `${VARIABLE_NAME}`
3. Keep `.env.mcp` in `.gitignore` (already configured)

### Limit Filesystem Access

The filesystem server is scoped to your project directory:
```
/Users/Shannanigans/ucp-samples
```

To expand access, edit the `args` in `.mcp.json`.

### Review Project-Scoped Servers

When team members clone this repo, they'll be prompted to approve MCP servers. This prevents malicious configurations from auto-executing.

---

## Benefits for Your UCP E-Commerce Project

### Development Workflow

1. **Database Queries**: Ask Claude to query your product database directly
2. **File Operations**: Have Claude read/write code without explicit tool calls
3. **Web Research**: Search for latest e-commerce best practices
4. **GitHub Integration**: Manage issues and PRs conversationally

### Deployment Monitoring

1. **Sentry**: Monitor errors in your deployed Vercel + Railway apps
2. **GitHub**: Check deployment status and create hotfix branches
3. **Database**: Query production database (with read-only credentials)

### Team Collaboration

1. **Shared Configuration**: `.mcp.json` is version-controlled
2. **Consistent Tools**: Everyone has the same MCP servers
3. **Secure Secrets**: Environment variables kept local

---

## Next Steps

1. ✅ MCP servers configured in `.mcp.json`
2. ⏳ Restart Claude Code to load servers
3. ⏳ Type `/mcp` to verify setup
4. ⏳ Sign up for free API keys (Brave Search, Sentry)
5. ⏳ Set environment variables
6. ⏳ Test integration: "Show me products in the database"

---

## Resources

- **MCP Documentation**: https://modelcontextprotocol.io
- **Claude Code MCP Guide**: https://code.claude.com/docs/en/mcp.md
- **Available MCP Servers**: https://github.com/modelcontextprotocol/servers
- **Brave Search API**: https://brave.com/search/api/
- **Sentry Free Tier**: https://sentry.io/pricing/

---

**Your MCP servers are ready! Restart Claude Code to activate them.** 🚀
