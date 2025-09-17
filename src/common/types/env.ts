import {z} from "zod";

export const envSchema = z.object({
    UMBRACO_STOREFRONT_API_KEY: z.string(),
    UMBRACO_BASE_URL: z.string().url(),
});