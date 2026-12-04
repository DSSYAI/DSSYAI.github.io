# GitHub Pages + Porkbun 自定义域名绑定备忘

当你把代码推送到 `DSSYAI.github.io` 后，只需要在 **Porkbun 域名控制台** 和 **GitHub 仓库设置** 两边对齐 DNS 记录，就能把自己的个人域名正式点亮啦！

---

## 第一步：在 Porkbun 后台填 DNS 记录

登录 Porkbun → **Domain Management** → 找到你的域名 → 点击 **DNS Records**（先删除原有的默认 `ALIAS` / `URL Redirect` / 冲突 `A` 记录，避免跳转冲突），然后添加以下记录：

| Type (类型) | Host (主机名) | Answer (指向地址) | 说明 |
| :--- | :--- | :--- | :--- |
| `A` | 留空 (根域名) | `185.199.108.153` | GitHub Pages IP #1 |
| `A` | 留空 (根域名) | `185.199.109.153` | GitHub Pages IP #2 |
| `A` | 留空 (根域名) | `185.199.110.153` | GitHub Pages IP #3 |
| `A` | 留空 (根域名) | `185.199.111.153` | GitHub Pages IP #4 |
| `CNAME` | `www` | `dssyai.github.io` | 让 `www` 子域名也正常访问 |

> 注：如果只用 `www` 或子域名（例如 `tavern.你的域名`），只需要一条 `CNAME` 指向 `dssyai.github.io` 即可。

---

## 第二步：在 GitHub 仓库绑定并开启 HTTPS

1. 打开仓库的 **Settings → Pages**。
2. 在 **Custom domain** 输入框填入你的域名并点 **Save**（GitHub 会自动往仓库根目录写入一个 `CNAME` 文件）。
3. 等待几分钟让 DNS 生效检查变绿后，勾选 **Enforce HTTPS**，从此全站自动拥有免费 SSL 绿锁加密！
