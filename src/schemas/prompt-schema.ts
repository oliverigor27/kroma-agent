import * as z from "zod";

export const PromptSchema = z.object({
    code: z.string(),
    instruction: z.string().max(6000)
})