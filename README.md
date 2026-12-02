# 菠萝吹雪 · 软件工程师作品集

从[在线风格总览](https://jzh971018.github.io/boluo-portfolio/#styles)选一张封面，或在作品页里切换风格。20 个版本围绕同一位软件工程师和三个示例项目展开。驾驶展区可以开车，工程书架可以翻页，交互终端支持输入命令。各版共用[一页 PDF 简历](assets/resume.pdf)。

## 本地预览

解压 ZIP 后，在能看到 `index.html`、`assets/`、`editions/` 和 `reworks/` 的文件夹中运行以下命令。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

浏览器打开 [http://127.0.0.1:8000/](http://127.0.0.1:8000/)。Windows 安装 Python 后也可以用 `py -m http.server 8000 --bind 127.0.0.1`。静态文件已准备好，网页所用图片、字体、音轨、模型及解码器都随项目提供，本地预览无需安装前端依赖。请保留目录层级，通过 HTTP 加载 JavaScript 模块与三维模型。驾驶体验需要支持 WebGL 的浏览器。

## 20 个版本

点击名称可查看该版入口文件。浏览实际页面请使用本地预览或 Pages 地址。

| 版本 | 可以体验什么 | 来源与许可 |
| --- | --- | --- |
| [菠萝暗房](editions/darkroom/index.html) | 选择工程静物底片，拖动显影线对照负片和照片 | [暗房交互参考](editions/darkroom/SOURCES.md) |
| [提花织造所](editions/loom/index.html) | 切换项目布样和纱色，观察经纬纹样 | [编织设计参考](editions/loom/SOURCES.md) |
| [潮汐观测站](editions/tide/index.html) | 切换观测站，拖动时间读潮位与项目记录 | [潮位图参考](editions/tide/SOURCES.md) |
| [蓝黄原版](editions/original/index.html) | 叠放人物卡、滚动作品和履历 | 基于提供的网页简历源文件 |
| [工程手册](editions/lab/index.html) | 从技术规格和实测结果看工程项目 | 视觉参考 [Teenage Engineering](https://teenage.engineering/products/computer-1) |
| [植物手记](editions/garden/index.html) | 按主题浏览开发笔记 | 视觉参考 [Maggie Appleton](https://maggieappleton.com/garden) |
| [像素桌面](editions/desk/index.html) | 点开桌面文件和项目窗口 | 交互参考 [98.js](https://98.js.org/) |
| [纸墨简历](editions/paper/index.html) | 在套色印刷和原色人像间切换 | 本项目的纸墨排版 |
| [霓虹工作台](editions/neon/index.html) | 移动指针观察工作台上的彩色光轨 | 本项目的工作台视觉 |
| [湖畔手记](editions/lakeside/index.html) | 随湖岸图像阅读杭州开发手记 | [Story 许可](editions/lakeside/Story-LICENSE.txt) · [中文字体许可](editions/lakeside/media/Noto-Serif-SC-LICENSE.txt) |
| [开发现场画报](editions/debug-comics/index.html) | 翻阅图文漫画里的开发现场 | [Comic Explainer 许可](editions/debug-comics/Comic-Explainer-LICENSE.txt) |
| [菠萝唱片室](editions/record-room/index.html) | 为三个工程案例播放各自的音轨 | [Formwork Revolver 许可](editions/record-room/Formwork-Revolver-LICENSE.txt) |
| [驾驶展区](reworks/drive/index.html) | 驾驶小车进入三维项目展区 | Bruno Simon · [来源记录](reworks/licenses/SOURCES.md) · [MIT](reworks/licenses/Bruno-Simon.txt) |
| [工程档案](reworks/columns/index.html) | 从多列滚动影像打开案例 | Codrops ColumnScroll · [来源记录](reworks/licenses/SOURCES.md) · [MIT](reworks/licenses/ColumnScroll.txt) |
| [字幕作品集](reworks/type/index.html) | 点选动态大字进入项目详情 | Codrops KineticTypePageTransition · [来源记录](reworks/licenses/SOURCES.md) · [MIT](reworks/licenses/KineticTypePageTransition.txt) |
| [工程书架](reworks/books/index.html) | 选择书封，打开书页并前后翻阅 | Codrops BookPreview · [模板及照片署名](reworks/licenses/BookPreview.txt) |
| [星云横卷](reworks/panorama/index.html) | 横向穿过星云面板，点开大图 | HTML5 UP Ethereal · [许可](reworks/licenses/Ethereal.txt) · [NASA 图源与摄影署名](reworks/licenses/Ethereal-sources.txt) |
| [交互终端](reworks/terminal/index.html) | 输入 `help`、`projects` 或 `themes` | Sat Naing · [来源记录](reworks/licenses/SOURCES.md) · [MIT](reworks/licenses/Terminal-Portfolio.txt) |
| [工程路线图](editions/transit/index.html) | 在三条线路中选站，查看对应工程项目 | [d3-tube-map 设计参考与本站实现](editions/transit/SOURCES.md) |
| [菠萝扭蛋屋](editions/capsule/index.html) | 转动把手出球，打开查看项目，翻阅图鉴 | [扭蛋机交互参考与素材说明](editions/capsule/SOURCES.md) |

部分页面的黄方身、绿叶冠和黑方墨镜形象依据提供的角色参考制作；[角色素材](assets/mascot/)集中存放。城市、学校、工作经历、项目指标和联系方式均为展示设定。角色、摄影、字体、音频和第三方模板分别适用各自的权利说明。二次分发时请保留各版署名、[六个交互版的固定源码版本及依赖许可](reworks/licenses/)和[共用排版字体许可](editions/_shared/fonts/)。

## 发布到 GitHub Pages

以下两种方式任选一种，用你有权限的 GitHub 账号与仓库操作。ZIP 提供静态网站文件，初始化仓库后即可从 `main` 根目录发布。

### 用 GitHub Desktop

1. 解压 ZIP。在 GitHub Desktop 选择 **File → New Repository**，在另一处新建名为 `boluo-portfolio` 的仓库，分支使用 `main`。
2. 将解压后**包含首页的文件夹里的内容**复制进新仓库，包含 `.nojekyll` 和 `.gitignore`。新仓库顶层应直接出现 `index.html`。
3. 在 **Changes** 中填写提交说明，点 **Commit to main**，再点 **Publish repository**。按你的账号权限和展示范围选择仓库可见性。

### 用命令行

在 GitHub 上先创建一个空仓库。打开解压后包含 `index.html` 的目录，将下方 `YOUR_ACCOUNT` 和仓库名替换为实际值后执行。

```sh
git init -b main
git add .
git commit -m "Add portfolio collection"
git remote add origin https://github.com/YOUR_ACCOUNT/boluo-portfolio.git
git push -u origin main
```

### 选择 Pages 发布目录

打开仓库的 **Settings → Pages**。在 **Build and deployment** 中选择 **Deploy from a branch**，分支设为 **main**，目录设为 **/(root)**，保存。首次发布完成后，使用 Pages 设置页给出的 **Visit site** 地址访问。保留根目录的 `.nojekyll`，静态页面即可直接发布。这样， `editions/_shared/` 下的共用资源也会随站点提供。[GitHub Pages 官方发布目录说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
