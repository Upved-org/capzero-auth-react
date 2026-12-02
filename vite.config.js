import { defineConfig, loadEnv } from "vite";
import basicSsl from "@vitejs/plugin-basic-ssl";
import react from "@vitejs/plugin-react";
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const target = env.API_BACKEND || "http://127.0.0.1:3001";
  return {
    plugins: [react(), basicSsl()],
    server: {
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
