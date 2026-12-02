# 潮汐观测站

交互参考为 Atsushi Nagase 的 MIT 项目 [ngs/tides-web，固定版本](https://github.com/ngs/tides-web/tree/6cfbc556584d6386b040bb445b35e975da43cac5)。原作的 [TideGraph.tsx](https://github.com/ngs/tides-web/blob/6cfbc556584d6386b040bb445b35e975da43cac5/src/components/TideGraph.tsx) 将潮位随时间的曲线、高低潮点和时间参考线放在同一个坐标系中。本站借鉴这种阅读关系，把时间参考线改为可拖动的工程日志游标。

界面、原生 SVG 绘图、色彩、指针交互、展示曲线和逐时项目事件均为本作品集原创。角色和简历沿用本站资源。它在浏览器内为三个虚构观测站计算 24 小时的周期曲线，展示的米制水位以及对应时间均为作品集演示数据，不代表真实海况。页面运行无需第三方地图、潮汐接口、字体服务或运行时依赖。
