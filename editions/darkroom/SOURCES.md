# 菠萝暗房 · 来源

暗房把三个软件工程项目编成三卷胶片。每卷三张静物，同一张照片以灰阶和反相两种方式冲印。项目故事和数值沿用站内示例履历。

- **接触印样**。msetkowski 的 contact-sheet 将一组照片装进带标注的连续画格，提供浅色和黑色底板。这里借鉴黑底、逐格编号和整卷预览，再让每一格承担切换作品的功能。网页版的胶片齿孔、编排与交互均为本页实现。[固定版本说明](https://github.com/msetkowski/contact-sheet/blob/c81603d51c5dfdf6468b6d34384b61e30c54d8e3/README.md) · [画格排布源码](https://github.com/msetkowski/contact-sheet/blob/c81603d51c5dfdf6468b6d34384b61e30c54d8e3/src/sheet.rs)
- **底片和正片对照**。sneas 的 img-comparison-slider 支持拖动分隔线和通过键盘比较两幅图像。本页参考这两种操作，以浏览器原生范围控件、CSS 裁剪和同一张本地图片的反相效果独立实现。两项参考均未引入第三方代码、字体或演示图片。[固定版本说明](https://github.com/sneas/img-comparison-slider/blob/c73939d61c8fb010342c9910f1de420edbf0b067/packages/img-comparison-slider/README.md) · [组件源码](https://github.com/sneas/img-comparison-slider/blob/c73939d61c8fb010342c9910f1de420edbf0b067/packages/img-comparison-slider/src/index.ts)
- **本站素材**。九张工程静物来自仓库已有的 [study 系列](../../reworks/media/)，黑白正片与底片由浏览器实时生成。操作员使用本站已有的[墨镜菠萝形象](../../assets/mascot/front.png)。[下载简历](../../assets/resume.pdf)使用全站共用文件。页面可离线浏览。
