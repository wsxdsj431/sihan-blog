# 思涵小站 · 个人博客

一个用原生 HTML / CSS / JavaScript 手写的个人博客，记录学习、生活与代码。无需任何构建工具和第三方依赖，`git clone` 后用浏览器直接打开 `index.html` 即可浏览。

- 作者：王思涵（四川传媒学院 2026 级计算机科学与技术专升本 3 班，学号 2026316010086）
- 课程：《开发工具与工程实践》期末作品
- 线上地址：`http://<你的服务器公网 IP>`

## 功能与特色

| 功能 | 说明 |
| --- | --- |
| 四个页面 | 首页 / 文章列表 / 生活 / 关于我，另有 5 篇文章详情页 |
| 响应式布局 | 桌面三列、平板两列、手机单列，导航在 768px 以下折叠为抽屉菜单 |
| 深浅色主题 | 右上角按钮切换，选择写入 `localStorage`，刷新后保持 |
| 文章分类筛选 | 文章列表页按"技术 / 学习 / 生活 / 读书"前端筛选，不刷新页面 |
| 滚动动效 | 基于 `IntersectionObserver` 的渐入动画与吸顶导航描边 |
| 回到顶部 | 滚动超过一屏后出现，平滑滚动 |
| 无外部依赖 | 不引用任何 CDN、字体或框架，断网也能完整显示 |

## 技术栈

- HTML5（语义化标签、`<article>` / `<time>` / ARIA 属性）
- CSS3（自定义属性做主题、Flex 与 Grid 布局、`clamp()` 流体字号、媒体查询）
- 原生 JavaScript（ES5 语法，无框架、无打包）
- Nginx 1.18 + Ubuntu 22.04（腾讯云 CVM）
- Git / GitHub 版本管理与部署

## 目录结构

```
.
├── index.html              首页
├── blog.html               文章列表（含分类筛选）
├── life.html               生活页（照片墙 + 年度时间线）
├── about.html              关于我（自我介绍、技能、基本信息）
├── posts/
│   ├── first-deploy.html   把网页放到互联网上的那一刻
│   ├── study-notes.html    专升本第一学期，我的时间被重新排布
│   ├── chengdu-autumn.html 成都的秋天，和一条走了很多遍的路
│   ├── git-commit.html     Git 教会我的事
│   └── reading-notes.html  《被讨厌的勇气》读书笔记
├── css/
│   └── style.css           全站样式（变量、布局、组件、响应式、打印）
├── js/
│   └── main.js             主题切换、移动菜单、滚动动效、分类筛选
├── img/                    站点图片（5 张封面 + 5 张生活图）
└── README.md
```

## 本地运行

方式一：直接双击 `index.html`，用浏览器打开。

方式二（推荐，接近线上环境）：在项目根目录启动一个静态服务器。

```bash
# Python 3
python -m http.server 8080

# 然后浏览器访问 http://localhost:8080
```

## 部署说明

服务器环境：腾讯云 CVM，Ubuntu 22.04，安全组放行 22 / 80 端口，已安装 Nginx。

```bash
# 1. 服务器上克隆仓库（首次）
sudo mkdir -p /var/www
cd /var/www
sudo git clone https://github.com/wsxdsj431/sihan-blog.git myblog

# 2. 修改 Nginx 站点配置
sudo nano /etc/nginx/sites-available/default
#   root /var/www/myblog;
#   index index.html;
#   location / { try_files $uri $uri/ =404; }

# 3. 检查并加载配置
sudo nginx -t
sudo systemctl reload nginx

# 4. 目录权限（Nginx 以 www-data 身份读取）
sudo chown -R www-data:www-data /var/www/myblog
sudo chmod -R 755 /var/www/myblog
```

之后每次更新只需两步：

```bash
# 本地
git add . && git commit -m "更新说明" && git push origin main

# 服务器
cd /var/www/myblog && sudo git pull origin main
```

## 开发过程说明

页面结构、配色方案与交互先由本人写出需求与提示词，借助 AI 辅助生成初版代码，再逐轮在浏览器中预览、指出问题、修改打磨。所有页面均经过真机预览：桌面 1440px、平板 768px、手机 375px 三种宽度下均无横向滚动、无元素重叠。

## 许可

仅用于课程学习与个人展示，图片为示意素材。
