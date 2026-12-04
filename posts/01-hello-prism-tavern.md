# 欢迎来到暗夜棱镜酒馆：如何 1 分钟扩展你的小站

这套小站故意做成了**纯静态、零构建依赖**的结构——不需要装一堆繁重的 `node_modules`，也不需要等漫长的 CI 编译流程。只要修改或新增文件并 `git push`，几十秒后全站就会自动更新！

---

## 一、目录结构一目了然

```text
DSSYAI.github.io/
├── index.html             # 网站主页（名片 + 工具馆 + 博客阅读器）
├── tavern.html            # 秘密小屋（壁炉酒馆 + 四宠互动 + 3D UR 卡）
├── css/theme.css          # 暗夜棱镜 & 日间晶体双主题样式
├── js/
│   ├── site-data.js       # ⭐ 全站配置总表（改站名、加文章、加工具都在这里）
│   ├── markdown.js        # 轻量零依赖 Markdown 渲染器
│   └── neko-widget.js     # 右下角可摸头小猫挂件
├── posts/                 # 存放你的 .md 博客文章
└── tools/                 # 存放独立单页 HTML 小工具 / 小游戏
```

---

## 二、怎么发一篇新文章？

1. 在 `posts/` 目录下新建一个 Markdown 文件，比如 `posts/04-my-first-note.md`。
2. 打开 [js/site-data.js](js/site-data.js)，往 `posts` 数组里加一条信息：

```javascript
{
  slug: "04-my-first-note",
  title: "我的第一篇自定义文章",
  date: "2026-12-05",
  category: "折腾手记",
  readTime: "2 分钟",
  summary: "一句话简介，会显示在主页卡片上。",
  file: "posts/04-my-first-note.md"
}
```

3. 运行 `git add . && git commit -m "new post" && git push`，新文章就自动上线啦！

---

## 三、怎么挂一个新的网页小工具？

只要你做出任何好玩的**单页 HTML 工具或小游戏**：

1. 把它放进 `tools/` 目录（比如 `tools/my-tool.html`）；
2. 在 [js/site-data.js](js/site-data.js) 的 `tools` 数组里加一条卡片信息；
3. 如果希望你的新工具也自动拥有暗夜棱镜外观和小猫挂件，直接引入 `../css/theme.css` 和 `../js/neko-widget.js` 即可！
