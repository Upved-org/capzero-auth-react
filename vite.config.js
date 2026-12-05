import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import basicSsl from "@vitejs/plugin-basic-ssl";
import react from "@vitejs/plugin-react";
const project = fileURLToPath(new URL(".", import.meta.url));
const client = join(project, "client");

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, project, "API_BACKEND");
  const target = env.API_BACKEND || "http://127.0.0.1:3001";
  return {
    root: client,
    build: { outDir: join(project, "dist"), emptyOutDir: true },
    plugins: [react(), basicSsl()],
    server: {
      fs: { strict: true, allow: [client, join(project, "node_modules")] },
      host: "localhost",
      port: 3000,
      strictPort: true,
      proxy: Object.fromEntries(
        ["/login", "/callback", "/refresh", "/logout", "/api"].map((path) => [
          path,
          { target, changeOrigin: false },
        ]),
      ),
    },
  };
});
