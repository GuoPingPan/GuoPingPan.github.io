# Guoping Pan · 个人主页模板

直接用浏览器打开 `index.html` 即可预览。采用紧凑的学术个人主页布局：左侧头像与身份、右侧简介，下接论文图文列表。页面由 HTML、CSS 和少量原生 JavaScript 组成，图片均在本地，使用系统字体，无需安装依赖。

- **更新个人资料：** 编辑 `index.html` 的顶部 About 区块。换头像时替换 `assets/homepage/portrait-v2.jpg`，并更新图片的说明和尺寸。
- **添加论文：** 在 More publications 的列表中复制一个 `<li class="publication">`，填入题名、作者、年份、发表状态及官方链接，并将对应论文图保存到资源目录、更新图片路径、尺寸和 alt 说明。已有项目页或代码时，在同一条目里加链接即可。需要突出展示的论文可放在 Selected research 图文列表。
- **更新经历：** 编辑 `index.html` 的 Experience 与 Education 列表。当前任职依据用户确认；2023 年实习和本科专业依据旧 CV。尚未确认的任职起始时间、入学与毕业年月未填入。
- **调整设计：** `assets/homepage/site.css` 开头的变量控制色彩，文件末尾是手机和窄屏的样式。

## GitHub Pages

此仓库已经整合新版首页，保留现有 Jekyll 构建配置。`/about/`、`/about.html` 跳转到首页；`/cv/` 与 `/resume` 跳转到首页 Experience 章节。

## 内容与图片来源

- 当前头像来自用户提供的照片，使用内置 imagegen 工具做背景虚化；网站使用压缩后的 `portrait-v2.jpg`。上一版头像保留为 `portrait.jpg`。
- TDV 图片来自[论文图 4](https://arxiv.org/html/2610.21792v1#S4.F4)，RoboDuet 图片来自[项目主页](https://locomanip-duet.github.io/)。
- 论文题录以各条目所链接的 arXiv、正式 DOI 或项目页为依据。当前为根据公开来源整理的精选清单，可继续补充。
- 原版附带的 Manrope 字体仍保留在资源目录，当前版使用系统字体；该字体许可证在 `assets/homepage/manrope-OFL.txt`。

## 头像处理

使用内置 imagegen 编辑。提示词要点：只对背景做自然浅景深虚化，弱化站台时刻表文字；保留人物脸部、眼镜、发型、侧脸姿态、黑衬衫及原有光线，人物清晰、边缘自然，不美颜、不重塑面部。网页以圆形裁切展示，靠上的焦点位置保留头发与脸部。

## 补充论文图片与经历来源

| 条目 | 原图来源 |
| --- | --- |
| Push-Wiper | [项目框架图](https://push-wiper.github.io/assets/images/framework.png) |
| STDR | [论文图 1](https://arxiv.org/html/2606.31377v1/framework.jpg) |
| OVAL | [论文图 1](https://arxiv.org/html/2604.12872v1/first.png) |
| PhaForce | [论文图 3](https://arxiv.org/html/2603.08342v1/Fig/exp.png) |
| M³Tac | [合著者主页的论文配图](https://www.shoujie.top/media/paper/TRO2024/pic.png) |
| Quadruped traversal | [论文图 4](https://arxiv.org/html/2404.18225v1/paper-climb.png) |

图片按原比例展示，保留完整内容；已压缩并随模板保存，不依赖在线图片加载。

Experience 中 2023 年实习和 Education 的专业名称来自[旧 CV](https://guopingpan.github.io/cv/)。当前联合创始人身份与清华毕业状态由用户确认。旧 CV 的学历年份未明确表示入学还是毕业，因此新版不沿用这些年份。

## Logo 与精选论文媒体

Experience 与 Education 的六个机构均使用公开的机构原始标识，资源已保存在 `assets/homepage/logos/`，保持比例。清华官网的白色标识置于紫色背景上。

| 机构 | 来源 |
| --- | --- |
| Zerith Robotics | [官网标识](https://zerith.com/dist/images/logo.png) |
| 上海期智研究院 | [官网 SVG](https://sqz.ac.cn/Public/Uploads/uploadfile/images/20211102/qizhilogo1.svg) |
| OpenMMLab | [官网标识](https://oss.openmmlab.com/www/community/mm.png) |
| 极视角 | [官网标识](https://ow.extremevision.com.cn/uploadfile/file/20260508/1778228433127875.png) |
| 清华大学 | [官网标识](https://www.tsinghua.edu.cn/image/logo180.png) |
| 西安电子科技大学 | [官网标识](https://www.xidian.edu.cn/2020images/logo-on.png) |

- **RoboDuet：** 当前使用用户提供的 `hamer.mp4` 制作的 `roboduet-hamer.gif`，保留完整约 5.8 秒内容，以 560×315、12 fps 循环播放。暂停时显示 `roboduet-hamer-poster.jpg`。
- **TDV：** 按用户选择使用原静态论文图 `tdv.jpg`，不展示 GIF。
- 每个 GIF 均可暂停。用户启用“减少动态效果”时，`site.js` 默认展示静态海报。
- 替换动画时修改 `index.html` 中对应图片的 `src`、`data-motion` 和 `data-static`，并更新图注与 alt。原静态论文图仍保留。

## ZERITH V2.5 与蓝紫配色

- Selected research 顶部新增 [ZERITH V2.5: From Predictive Power to Policy Learnability](https://www.zerith.com/blog/zerith-2-5/)，按官网标为 2026 年 11 月技术报告、团队署名 ZERITH Z-Lab。
- 附上官网报告、代码、模型与数据集链接。配图来自[官方演示海报](https://www.zerith.com/blog/zerith-2-5/assets/img/bin_lining_hero-en-20261115.jpg)，已保存为本地 `zerith-v25.jpg`。
- 页面背景、链接及少量装饰采用用户参考图的蓝紫色系；正文位于浅色阅读区域，姓名保持 27px。配色在 CSS 末尾的 Blue–violet palette 区块调整。


## 2026-12-10 发表状态核对

依据 [IROS 2026 官方论文索引](https://2026.ieee-iros.org/program/paper-index/)，以下四篇均已列入会议正式程序，页面统一标为 IROS 2026，并保留 arXiv 作为阅读入口：

| 论文 | 官方论文编号 | 会议记录 |
| --- | --- | --- |
| TDV | 1267 | [官方索引](https://2026.ieee-iros.org/program/paper-index/#pi-nojs-1267) |
| Push-Wiper | 2266 | [官方索引](https://2026.ieee-iros.org/program/paper-index/#pi-nojs-2266) |
| STDR | 2333 | [官方索引](https://2026.ieee-iros.org/program/paper-index/#pi-nojs-2333) |
| PhaForce | 1719 | [官方索引](https://2026.ieee-iros.org/program/paper-index/#pi-nojs-1719) |

这里确认的是会议收录及报告安排；未将 arXiv DOI 误当作出版社 DOI，也未填写未经核实的卷期和页码。作者列表仍沿用所链接的 arXiv 版本。
