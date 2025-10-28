import { openapi } from "@elysiajs/openapi";
import { Elysia } from "elysia";
import { z } from "zod";
import { betterAuthPlugin, OpenAPI } from "./http/plugins/better-auth";

const app = new Elysia()
	.use(openapi({
		mapJsonSchema: {
			zod: z.toJSONSchema
		},
		documentation: {
			components: await OpenAPI.components,
			paths: await OpenAPI.getPaths()
		}
	}))
	.use(betterAuthPlugin)
	.get("/", () => "Hello Elysia")
	.get(
		"/users/:id",
		({ params, user }) => {
			const userId = params.id;

			const authenticatedUserName = user.name;

			console.log({ authenticatedUserName })

			return { id: userId, name: "Diego Fernandes" };
		},
		{
			auth: true,
			detail: {
				summary: "Buscar um usuário pelo ID:",
				tags: ["users"],
			},
			params: z.object({
				id: z.string(),
			}),
			response: {
				200: z.object({
					id: z.string(),
					name: z.string(),
				}),
			},
		},
	)
	.listen(3333);

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
