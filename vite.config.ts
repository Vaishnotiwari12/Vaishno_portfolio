import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
<<<<<<< HEAD
import { componentTagger } from "lovable-tagger";
=======
>>>>>>> 920dc1e1e1fafeea386a04d35a1c479478f0229b

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
<<<<<<< HEAD
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
=======
  plugins: [react()].filter(Boolean),
>>>>>>> 920dc1e1e1fafeea386a04d35a1c479478f0229b
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
