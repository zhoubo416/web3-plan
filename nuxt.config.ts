export default defineNuxtConfig({
  modules: ["@nuxt/ui"],
  ui: {
    global: true
  },
  css: ["~/assets/css/main.css"],
  app: {
    head: {
      title: "Web3 学习路线 · 以太坊方向",
      meta: [
        {
          name: "description",
          content:
            "3-6 个月 Web3 以太坊学习路线，包含基础、项目实战与面试准备，可跟踪进度。"
        }
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        { 
          rel: "stylesheet",
          href:
            "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
        }
      ]
    }
  },
  typescript: {
    tsConfig: {
      include: ["../node_modules/@prisma/client"]
    }
  }
});
