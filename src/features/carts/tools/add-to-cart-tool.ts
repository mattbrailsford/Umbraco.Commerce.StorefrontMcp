import { createJsonResult } from "../../../common/mcp/tools/tool-result-helpers.js";
import { ToolDefinition } from "../../../common/mcp/tools/tool-definition.js";
import { Order } from "../../../infrastructure/umbraco-commerce-storefront/index.js";
import { z } from "zod";
import { cartRequestScheme } from "../types/cart.js";

const addToCartRequestSchema = cartRequestScheme.extend({
    productReference: z.string().describe('The unique reference of the product to add to the cart'),
    quantity: z.number().min(1).default(1).describe('The quantity of the product to add to the cart')
})

const addToCartTool = {
    name: 'add_to_cart',
    description: 'Create a new shopping cart for a specified store. This tool initializes a new cart instance that can be used to add products and manage the shopping process. The store is identified by its unique ID or alias.',
    paramsSchema: addToCartRequestSchema.shape,
    execute: async (args, context) => {

        const { storeIdOrAlias, cartId , productReference, quantity } = args;

        // Get the current order
        const { data: order } = await Order.addProductToOrder({
            headers: {
                "Api-Key": process.env.UMBRACO_STOREFRONT_API_KEY!,
                Store: storeIdOrAlias!
            },
            path: {
              orderId: cartId  
            },
            query:{
                fields: "id"
            },
            body: {
                productReference,
                quantity
            }
        });

        if (!order) {
            throw new Error(`Failed to add product ${productReference} to order ${cartId} for store ${storeIdOrAlias}`);
        }

        return createJsonResult({
            order
        });
    }

} satisfies ToolDefinition<typeof addToCartRequestSchema.shape>;

export default addToCartTool;