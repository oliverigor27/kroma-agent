import Fastify from "fastify";
import routes from "./routes.js";

const fastify = Fastify({
    logger: true
});

fastify.register(routes);

fastify.listen({port: 3000}, (error, address) => {
    if(error)
    {
        console.error(error);
        process.exit();
    }
});