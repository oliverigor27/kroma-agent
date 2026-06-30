import type { FastifyInstance } from "fastify";
import { serializerCompiler, validatorCompiler, type ZodTypeProvider } from "fastify-type-provider-zod";
import { PromptSchema } from "./schemas/prompt-schema.js";
import type { PromptResponse } from "./schemas/prompt-response.js";
import { agent } from "./agents/code-agent.js";

export default (fastify: FastifyInstance) => {
    fastify.setValidatorCompiler((validatorCompiler));
    fastify.setSerializerCompiler(serializerCompiler);
    const route = fastify.withTypeProvider<ZodTypeProvider>();

    route.get("/", (req, res) => {
        res.send({message: "Hello Kroma"});
    });

    route.post("/prompt", {schema: {body: PromptSchema}}, async (req, res) : Promise<PromptResponse> => {
        const { code, instruction } = req.body;
        const aiResponse = await agent(code, instruction);
        const result = JSON.parse(aiResponse.response);
        return {
            result,
            metrics: {
                model: aiResponse.model,
                promptTokens: aiResponse.prompt_eval_count,
                generatedTokens: aiResponse.eval_count,
                totalDuration: aiResponse.total_duration
            }
        };
    })
}