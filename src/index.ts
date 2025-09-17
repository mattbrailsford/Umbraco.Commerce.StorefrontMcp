import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { envSchema } from "./common/types/env.js";
import { registerTools } from "./common/mcp/tools/tool-registrar.js";

// The main execution loop
const main = async () => {
    
    // Validate environment variables
    const env = envSchema.parse(process.env)
    
    // Create the MCP server
    const server = new McpServer({
        name: "umbraco-commerce-storefront-mcp-server",
        version: "1.0.0"
    });
    
    // Register all tools and resources
    await registerTools({ server });

    // Start receiving messages on stdin and sending messages on stdout
    await server.connect(new StdioServerTransport());
};

// Global error handling
main().catch((error) => {
    console.error("Error:", error);
    process.exit(1);
});