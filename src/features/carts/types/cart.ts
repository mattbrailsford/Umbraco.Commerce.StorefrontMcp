import { storeIdOrAliasRequestSchema } from "../../../common/types/store.js";
import { z } from "zod";

export const cartRequestScheme = storeIdOrAliasRequestSchema.extend({
    cartId: z.string().uuid().describe('The unique identifier of the cart to retrieve')
});