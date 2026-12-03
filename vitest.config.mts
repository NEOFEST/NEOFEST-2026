import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Samakan alias "@" dengan tsconfig.json supaya tes .tsx bisa mengimpor
// komponen lewat jalur yang sama seperti aplikasi.
const akar = fileURLToPath(new URL(".", import.meta.url)).replace(/[\\/]$/, "");

export default defineConfig({
  resolve: {
    alias: { "@": akar },
  },
});
