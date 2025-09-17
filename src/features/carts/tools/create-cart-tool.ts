import { createJsonResult } from "../../../common/mcp/tools/tool-result-helpers.js";
import { ToolDefinition } from "../../../common/mcp/tools/tool-definition.js";
import { storeIdOrAliasRequestSchema } from "../../../common/types/store.js";
import { Order } from "../../../infrastructure/umbraco-commerce-storefront/index.js";

const createCartTool = {
    name: 'create_cart',
    description: 'Create a new shopping cart for a specified store. This tool initializes a new cart instance that can be used to add products and manage the shopping process. The store is identified by its unique ID or alias.',
    paramsSchema: storeIdOrAliasRequestSchema.shape,
    execute: async (args, context) => {

        const { storeIdOrAlias } = args;

        // Get the current order
        const { data: order } = await Order.createOrder({
            headers: {
                "Api-Key": process.env.UMBRACO_STOREFRONT_API_KEY!, 
                Store: storeIdOrAlias!
            },
            query:{
                fields: "id"
            },
            body: {
                
            }
        });
        
        if (!order) {
            throw new Error(`Failed to create order for store ${storeIdOrAlias}`);
        }

        return createJsonResult({
            order
        });
    }

} satisfies ToolDefinition<typeof storeIdOrAliasRequestSchema.shape>;

export default createCartTool;