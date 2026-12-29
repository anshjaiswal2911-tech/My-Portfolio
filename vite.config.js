import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import leetcodeHandler from './api/leetcode.js'

function localApiPlugin() {
  return {
    name: 'local-leetcode-api',
    configureServer(server) {
      server.middlewares.use('/api/leetcode', async (req, res) => {
        const url = new URL(req.url || '', 'http://localhost');
        req.query = Object.fromEntries(url.searchParams.entries());

        const wrappedRes = {
          statusCode: 200,
          setHeader: (k, v) => res.setHeader(k, v),
          status(code) {
            this.statusCode = code;
            res.statusCode = code;
            return this;
          },
          json(body) {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(body));
            return this;
          },
          end(body) {
            res.end(body);
            return this;
          },
        };

        await leetcodeHandler(req, wrappedRes);
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react(), localApiPlugin()],
})
