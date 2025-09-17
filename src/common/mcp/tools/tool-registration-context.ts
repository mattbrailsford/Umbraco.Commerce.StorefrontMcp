import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

/**
 * Context object passed to tool registration functions
 */
export interface ToolRegistrationContext {
    server: McpServer;
}