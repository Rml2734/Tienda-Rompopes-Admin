import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: 'index.html',  // login
        admin: 'admin.html'  // panel de administración
      }
    }
  }
});
