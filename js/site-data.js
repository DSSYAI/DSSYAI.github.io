/**
 * 全站内容配置中心 —— 以后想改名字、加新工具或发新博客，只需要改这里！
 */
window.SITE_DATA = {
  profile: {
    siteName: "Prism Tavern · 棱镜酒馆",
    handle: "DSSYAI",
    badge: "✦ 个人主页 · 创意工具 · 折腾手记 · 秘密酒馆",
    heroTitle: "欢迎光临我的暗夜棱镜小站",
    heroSubtitle:
      "这是一个不依赖复杂构建工具的纯静态空间——装着我写的小工具、折腾记录，还有壁炉角落里那只紫瞳小猫猫。",
    githubUrl: "https://github.com/DSSYAI",
    statusNote: "Powered by GitHub Pages · 纯静态零构建",
  },

  // 小工具 & 作品陈列馆（新增工具只需在 tools/ 放一个 HTML 文件，再往这里加一条记录）
  tools: [
    {
      id: "boids-lab",
      icon: "📐",
      title: "Boids 鸟群几何实验室",
      badge: "极简手势 · 算法可视化",
      badgeStyle: "cyan",
      url: "tools/boids-lab.html",
      desc: "纯白极简几何风的 Reynolds 1986 鸟群沙盒！左键框选并拖拽指定飞向、右键吸引/驱散、双击放飞新鸟，支持透视单鸟感知圆与三色受力向量。",
      tags: ["Boids算法", "纯手势", "交互实验"]
    },
    {
      id: "tavern-gacha",
      icon: "🎴",
      title: "酒馆奇遇盲盒机",
      badge: "小游戏 · 支持导入导出",
      badgeStyle: "gold",
      url: "tools/tavern-gacha.html",
      desc: "原创 3D 彩虹全息抽卡机！开包收集跨时代奇葩人物与酒馆伙伴，内置图鉴收藏与 JSON 一键备份导入。",
      tags: ["3D全息", "纯本地存档", "原创"]
    },
    {
      id: "prism-palette",
      icon: "💎",
      title: "液态金属棱镜调色盘",
      badge: "视觉设计工具",
      badgeStyle: "cyan",
      url: "tools/prism-palette.html",
      desc: "灵感来自金属镓与光学折射！实时拖拽调节多色渐变角度、光泽预览卡片，一键复制完整 CSS 代码。",
      tags: ["CSS生成", "Obsidian风", "实用"]
    },
    {
      id: "neko-tavern",
      icon: "🐱",
      title: "酒馆猫猫秘密小屋",
      badge: "隐藏彩蛋页",
      badgeStyle: "",
      url: "tavern.html",
      desc: "壁炉火光、四只像素伙伴同台、可摸头吃大米的猫猫立绘，还有一张会跟着鼠标晃动闪光的专属 UR 卡。",
      tags: ["彩蛋", "像素风", "互动音效"]
    }
  ],

  // 博客文章清单（在 posts/ 目录新增 .md 文件后，把文件名加到此处即可自动渲染）
  posts: [
    {
      slug: "01-hello-prism-tavern",
      title: "欢迎来到暗夜棱镜酒馆：如何 1 分钟扩展你的小站",
      date: "2026-12-04",
      category: "建站笔记",
      readTime: "3 分钟",
      summary: "介绍这套零构建静态站点的目录结构：怎么写一篇新的 Markdown 文章、怎么挂上一个自己写的 HTML 小工具。",
      file: "posts/01-hello-prism-tavern.md"
    },
    {
      slug: "02-obsidian-gallium-ui-notes",
      title: "如何用纯 CSS 做出「液态金属镓 × 棱镜折射」质感",
      date: "2026-12-04",
      category: "视觉设计",
      readTime: "4 分钟",
      summary: "拆解 1.5px 流光渐变边框、毛玻璃层叠与鼠标驱动 3D 彩虹高光卡片的核心代码原理。",
      file: "posts/02-obsidian-gallium-ui-notes.md"
    },
    {
      slug: "03-static-site-porkbun-notes",
      title: "GitHub Pages + Porkbun 自定义域名绑定备忘",
      date: "2026-12-04",
      category: "折腾手记",
      readTime: "3 分钟",
      summary: "记录 Porkbun 根域名 A 记录、www CNAME 以及开启免费 HTTPS 强制加密的关键步骤。",
      file: "posts/03-static-site-porkbun-notes.md"
    }
  ]
};
