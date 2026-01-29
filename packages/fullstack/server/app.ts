import { serve } from "bun";
import dashboard from "../public/dashboard.html";
import homepage from "../public/index.html";

const server = serve({
  port: 4000,
  routes: {
    // ** HTML imports **
    // Bundle & route index.html to "/". This uses HTMLRewriter to scan
    // the HTML for `<script>` and `<link>` tags, runs Bun's JavaScript
    // & CSS bundler on them, transpiles any TypeScript, JSX, and TSX,
    // downlevels CSS with Bun's CSS parser and serves the result.
    "/": homepage,
    // // Bundle & route dashboard.html to "/dashboard"
    "/dashboard": dashboard,

    "/api/users/:id": async req => {
      const { id } = req.params;
      // const user = await getUserById(id);
      return Response.json({
        id: id,
        name: 'letter',
        sex: 'female'
      });
    },
    "/api/demo": async req => {
      // const user = await getUserById(id);
      return Response.json({
        id:'demoid',
        name: 'letter',
        sex: 'female'
      });
    },

    // Multiple parameters
    "/api/users/:userId/posts/:postId": async req => {
      const { userId, postId } = req.params;
      // const post = await getPostByUser(userId, postId);
      return Response.json({ userId, postId});
    },

    // Wildcard routes
    "/api/files/*": async req => {
      const filePath = req.params["*"];
      // const file = await getFile(filePath);
      return new Response(filePath);
    }
    // ** API endpoints ** (Bun v1.2.3+ required)
    // "/api/users": {
    //   async GET(req) {
    //     const users = await sql`SELECT * FROM users`;
    //     return Response.json(users);
    //   },
    //   async POST(req) {
    //     const { name, email } = await req.json();
    //     const [user] = await sql`INSERT INTO users (name, email) VALUES (${name}, ${email})`;
    //     return Response.json(user);
    //   },
    // },
    // "/api/users/:id": async req => {
    //   const { id } = req.params;
    //   const [user] = await sql`SELECT * FROM users WHERE id = ${id}`;
    //   return Response.json(user);
    // },
  },

  // Enable development mode for:
  // - Detailed error messages
  // - Hot reloading (Bun v1.2.3+ required)
  // development: true,
  development: {
    hmr: true,
    console: true
  }
});

console.log(`Listening on ${server.url}`);