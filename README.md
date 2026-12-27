# Sheyla OS — Y2K Pink macOS Personal Homepage ♡

千禧复古粉红 Mac OS X Aqua 风格的个人主页网站（零构建依赖，纯原生 HTML / CSS / JavaScript + Web Audio API）。

## 特色功能

- **粉红 Aqua 桌面体验**：粉红→薄荷青渐变壁纸（菜单栏 `View` 支持切换 4 套壁纸）、半透明果冻顶栏、自定义粉色 3D 光标、悬浮缩放玻璃 Dock 栏与完整可拖拽多窗口系统。
- **Dress up Sheyla! 换装小游戏**：基于新版冰雾绿发大圆眼 IP 打造的矢量纸娃娃换装室，支持 6 大衣橱分类（上衣 / 下装 / 墨镜眼神 / 发型发饰 / 鞋子 / 小猫与道具）共 35 件单品自由叠穿、5 套舞台背景、随机搭配、以及一键保存 PNG 拍立得。
- **My Blog（30 篇技术博客）**：同步自 [zcy530.github.io](https://zcy530.github.io/)，支持 5 大技术分类筛选、关键词实时搜索、目录快速跳转、代码块一键复制与按需懒加载。
- **My Projects（13 个开源作品集）**：收录个人趣味小游戏、Three.js 3D 场景与实用小工具，每张卡片均直达 GitHub 仓库。
- **CD Player & 趣味小组件**：内置 Web Audio API 实时合成的 4 首千禧梦幻 Lo-Fi 旋律、本地持久化 Notepad、可解锁彩蛋的 `Secret Stuff`（密码 `1111`）、宝丽来拍立得、留言板与每日打卡。

## 本地预览（推荐启动本地服务以解锁本地 AI 与 Microsoft Edge 直连）

```bash
python3 server.py --port 8765
```

浏览器访问 `http://127.0.0.1:8765/` 即可（也支持直接双击 `index.html` 纯静态打开）。

## 同步 GitHub 博客文章

当 `zcy530/Hugo-Personal-Blog-docura` 新增或更新文章后，执行：

```bash
python3 scripts/sync_github_blog.py
```
