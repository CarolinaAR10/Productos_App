import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  server:{
    host:true
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "favicon.ico",
        "robots.txt",
        "apple-touch-icon.png",
        "icons/*.png"
      ],
      manifest: {
        name: "Crud Productos",
        short_name: "Productos",
        description: "Aplicación CRUD de Productos con IndexedDB",
        theme_color: "#ffffff",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#ffffff",

        icons: [
          {
            src: "icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "icons/icon-512x512.png",
            sizes: "512x512",
            type: "image/png"
          },
          {
            src: "icons/icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
          }
        ],

        screenshots: [
          {
            src: "screenshots/screen1.png",
            sizes: "320x320",
            type: "image/jpeg",
            form_factor: "wide"
          },
          {
            src: "screenshots/screen2.png",
            sizes: "870x653",
            type: "image/jpeg",
            form_factor: "narrow"
          }
        ]
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,jpg,jpeg}"],
        navigateFallback: "index.html"
      }
    })
  ]
});
