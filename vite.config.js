import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: 'index.html',
        admin: 'admin.html',
        tours: 'admin-tours.html',
        hotels: 'admin-hotels.html',
        users: 'admin-users.html',
        login: 'login.html',
        detail: 'tour-detail.html'
      }
    }
  }
});
