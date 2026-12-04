# Prism Tavern · 暗夜棱镜酒馆

基于零构建纯静态架构（HTML + CSS + JS + Markdown）构建的个人主页、创意小工具陈列馆、折腾手记与酒馆猫猫秘密小屋。

## 目录结构

- `index.html`：主页（个人名片、工具陈列、Markdown 博客阅读器）
- `tavern.html`：酒馆猫猫秘密小屋（互动壁炉、四宠舞台、专属 3D 棱镜卡）
- `tools/`：独立 HTML 小工具 / 小游戏目录
  - `tools/boids-lab.html`：Boids 鸟群几何实验室（纯白极简手势沙盒与算法向量透视）
  - `tools/prism-palette.html`：液态金属棱镜调色盘 & CSS 生成器
  - `tools/tavern-gacha.html`：酒馆奇遇盲盒机（支持本地图鉴与 JSON 导入/导出）
- `posts/`：Markdown 文章目录
- `js/site-data.js`：全站内容配置清单（修改标题、添加文章与工具均在此处登记）

## 如何新增文章或小工具

1. **新增文章**：将 `.md` 文件放入 `posts/`，并在 `js/site-data.js` 的 `posts` 数组中添加一条记录。
2. **新增工具**：将单页 `.html` 文件放入 `tools/`，并在 `js/site-data.js` 的 `tools` 数组中添加一条记录。
3. **本地预览**：由于浏览器安全策略限制，直接通过 `file://` 打开时无法 `fetch` 本地 `.md` 文件；可用 `python -m http.server 8000` 本地预览，推送到 GitHub Pages 后即可直接线上阅读。
