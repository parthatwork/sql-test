import { SQL } from "bun";
const url: string = process.env.DATABASE_URL!
const pg: SQL = new SQL(url)
const data = await pg`SELECT * FROM information_schema.tables`;

Bun.serve({
	port: 3000,
	routes: {
		"/": new Response(`DATA: ${data}`),
	}
});
