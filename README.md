# 江湾漫游 · FDU Jiangwan 3D

[进入复旦大学江湾校区](https://avaricezhao.github.io/FDU-Jiangwan-3D/)　·　[李兆基图书馆](https://avaricezhao.github.io/FDU-Jiangwan-3D/#1)　·　[二号交叉学科楼](https://avaricezhao.github.io/FDU-Jiangwan-3D/#13)　·　[教学楼拱门](https://avaricezhao.github.io/FDU-Jiangwan-3D/#45)

[![从中心广场望向日湖、图书馆与法学楼的三维场景](preview.jpg)](https://avaricezhao.github.io/FDU-Jiangwan-3D/)

从中心广场出发，沿日湖散步，或把时间条拖到傍晚，看校园亮起灯光。支持电脑和手机浏览器，需要 WebGL 2。

## 18.1 漫游性能

拖动鸟瞰、切换地点和第一人称转身时，保持原有分辨率、抗锯齿、阴影、倒影、植被和天气效果。显卡忙时优先绘制最新视角，停止移动后也会补齐最后一帧。

电脑端会提前准备常用场景、材质和部分室内空间，减少第一次按 F 漫游、按 E 进楼时的停顿。这会多用一些内存。触屏设备和浏览器报告内存较少的设备仍按需加载。网络较慢时，树冠会在高清贴图到达后自动更新。

18.1.1 在电脑端分批上传大贴图，全部就绪后再切换到高清画面。提前准备田径场和球场的地面，减少从广场向图书馆走时的停顿。

## 18.0 四季江湾与二号交叉学科楼

[从四楼看中庭](https://avaricezhao.github.io/FDU-Jiangwan-3D/#13-atrium)　·　[三楼乒乓球桌](https://avaricezhao.github.io/FDU-Jiangwan-3D/#13-pingpong)　·　[二楼学习平台](https://avaricezhao.github.io/FDU-Jiangwan-3D/#13-platform)　·　[一楼入口](https://avaricezhao.github.io/FDU-Jiangwan-3D/#13-hall)

从一楼大屏右侧沿台阶上楼，经过两个小桌位就到了学习平台。三、四楼是连通的方形回廊。三楼 DataSalon 旁有两张蓝色乒乓球桌。数字键 1 到 4 可以选层，按 V 切换取景角度。楼层尺寸、球桌的摆向和后廊楼梯根据可见空间估算。

| 季节 | 漫游取景点 | 实景参考 |
| --- | --- | --- |
| 春 | [校友林牡丹](https://avaricezhao.github.io/FDU-Jiangwan-3D/?season=spring&time=10:42#10-peony) | [复旦园中开牡丹](https://news.fudan.edu.cn/2025/0409/c239a144854/page.htm) |
| 夏 | [荷花池夏荷](https://avaricezhao.github.io/FDU-Jiangwan-3D/?season=summer&time=09:16#10-lotus) | [江湾光影](https://jwb.fudan.edu.cn/15/9b/c43880a660891/page.htm) |
| 秋 | [韶华大道银杏](https://avaricezhao.github.io/FDU-Jiangwan-3D/?season=autumn&time=14:20#33-ginkgo) | [复旦校园秋色](https://newsroom.fudan.edu.cn/_s3/2026/1202/c31a151362/page.psp) |
| 冬 | [月湖水杉](https://avaricezhao.github.io/FDU-Jiangwan-3D/?season=winter&time=16:38#8-winter) | [江湾冬日](https://news.fudan.edu.cn/2021/1224/c43a129345/page.htm) |

季节与天气可分别选择。试试[雨中的西院](https://avaricezhao.github.io/FDU-Jiangwan-3D/?season=summer&sky=rain&intensity=70&time=16:55#13-yard1)和[飘雪的月湖](https://avaricezhao.github.io/FDU-Jiangwan-3D/?season=winter&sky=snow&intensity=75&time=10:36#8-winter)。日照、天气和物候是场景模拟。西院停车区补了路缘绿地，[南食堂肯德基](https://avaricezhao.github.io/FDU-Jiangwan-3D/?time=20:12#21-kfc)更新了门头图案。

## 17.9 场景更新

- [从二号交叉学科楼侧门看猫](https://avaricezhao.github.io/FDU-Jiangwan-3D/?time=14:10#13-yard-threshold)　门内左边的两个软窝朝向门口，三花猫蜷在深色窝里。按 F 进入步行模式，可以在垫子前向右转进走道。
- [北食堂单车停放区](https://avaricezhao.github.io/FDU-Jiangwan-3D/?time=14:10#22-bikes)　12 辆共享单车停在路边的白线内。切换到[车排正面](https://avaricezhao.github.io/FDU-Jiangwan-3D/?time=14:10#22-row)能看到车位与花池的间距。

## 17.8 新增视角

- [二号交叉学科楼转角门口](https://avaricezhao.github.io/FDU-Jiangwan-3D/?time=14:10#13-yard-corner)　侧门开在窄窗那面墙上，进门左边是[猫窝](https://avaricezhao.github.io/FDU-Jiangwan-3D/#13-yard-beds)，右边通往走道。切换到[停车区](https://avaricezhao.github.io/FDU-Jiangwan-3D/?time=14:10#13-yard-apron)，可从树池旁沿沥青路走到车排。
- [二号交叉学科楼西院的阴天傍晚](https://avaricezhao.github.io/FDU-Jiangwan-3D/?time=16:55&sky=overcast#13-yard1)　从玻璃棚边走进停车区，沿着草坪转角寻找成排的空调外机、检修盖和弧形停车带。入夜后，从[侧门](https://avaricezhao.github.io/FDU-Jiangwan-3D/?time=20:08#13-yard-door)可以看到管道、路灯和食碗。
- [A 教学楼东门](https://avaricezhao.github.io/FDU-Jiangwan-3D/?time=19:57#6-east)　从非机动车道走上台阶，靠近玻璃门按 E 进入中庭。白天可从[弧墙门额](https://avaricezhao.github.io/FDU-Jiangwan-3D/#6-letter)近看题字。
- [2 号门校名石](https://avaricezhao.github.io/FDU-Jiangwan-3D/?time=19:49#34-stone)　切换到[闸机入口](https://avaricezhao.github.io/FDU-Jiangwan-3D/#34-entry)后按 F 步行入校。
- [生活园区主路](https://avaricezhao.github.io/FDU-Jiangwan-3D/#31-avenue)　沿树荫走到 [16 号楼门口](https://avaricezhao.github.io/FDU-Jiangwan-3D/#31-entry16)，可以走进门厅，看看迎新告示和柜台。

## 值得走一走的路线

- 站在 [中心广场喷泉边](https://avaricezhao.github.io/FDU-Jiangwan-3D/#32-3) 看图书馆的倒影。回到广场，沿环阶走向 [廖凯原法学楼](https://avaricezhao.github.io/FDU-Jiangwan-3D/#2)，可以经侧面坡道上台阶，也可以绕到 [楼后庭院](https://avaricezhao.github.io/FDU-Jiangwan-3D/#2-1)。
- 从 [智华楼中庭](https://avaricezhao.github.io/FDU-Jiangwan-3D/#20-hall) 上楼，穿过 [三楼连廊](https://avaricezhao.github.io/FDU-Jiangwan-3D/#45-hall)，走到 [A 教学楼](https://avaricezhao.github.io/FDU-Jiangwan-3D/#6-hall)。拱门上方的环形天井能看见下方的道路。
- 在 [A 教学楼二楼回廊](https://avaricezhao.github.io/FDU-Jiangwan-3D/#6-stairs) 走进楼梯间，左边上三楼，右边下一楼。
- 在 [图书馆中庭](https://avaricezhao.github.io/FDU-Jiangwan-3D/#1-hall) 沿弧形台阶登上阅读平台，抬头看玻璃天窗和校徽圆窗。
- 从 [二号交叉学科楼](https://avaricezhao.github.io/FDU-Jiangwan-3D/#13) 走近中间的玻璃门，直接进入 [一层大厅](https://avaricezhao.github.io/FDU-Jiangwan-3D/#13-hall)。出门过草坪，到 [餐车木平台](https://avaricezhao.github.io/FDU-Jiangwan-3D/#41) 找斜对角的 [全家](https://avaricezhao.github.io/FDU-Jiangwan-3D/#43)。
- 到 [二号交叉学科楼西院](https://avaricezhao.github.io/FDU-Jiangwan-3D/#13-yard) 找到沿墙转弯的银色管道。傍晚可以近看 [迷彩猫屋上的黑白猫](https://avaricezhao.github.io/FDU-Jiangwan-3D/?time=17:32#13-yard-cat)，再进侧门看看 [左手边的猫窝](https://avaricezhao.github.io/FDU-Jiangwan-3D/?time=17:03#13-yard-beds)。
- 到 [南食堂](https://avaricezhao.github.io/FDU-Jiangwan-3D/?time=20:12#21-kfc) 看弧形大厅旁亮着灯的 [肯德基门面](https://avaricezhao.github.io/FDU-Jiangwan-3D/?time=20:12#21-shop)。
- 从 [江湾北食堂](https://avaricezhao.github.io/FDU-Jiangwan-3D/#22-1) 旁的室外扶梯上二楼，或沿台阶进一楼。

## 漫游操作

| 想做什么 | 操作 |
| --- | --- |
| 看建筑 | 点击地标，切换正面、近景、斜侧和俯瞰 |
| 搜索地点 | 按 M，输入地点名称并回车 |
| 进入或退出第一人称 | 按 F 或点击「第一人称」 |
| 移动和环顾 | WASD 行走，移动鼠标环顾，Esc 释放鼠标。触屏可使用方向键和拖动 |
| 调节速度 | + 和 − 调速，0 恢复默认，Shift 临时加速 |
| 进入建筑 | 点击「室内导览」，或在支持进入的建筑门前按 E |
| 切换光照 | 拖动时间条，或选择日间、黄昏、夜晚 |
| 切换季节与天气 | 点击时间条旁的季节天气按钮，选择春夏秋冬及晴、阴、雨、雾、雪，可调节雨、雾、雪的强度 |
| 看太阳或月亮 | 在室外点击「看太阳」或「看月亮」，再按一次回到原视角 |
| 隐藏界面 | 按 H，再按一次恢复 |

## 本地运行

`docs/` 含可直接部署的静态网页。下载仓库后在根目录运行以下命令，再访问 http://localhost:8080/ 。

```sh
python -m http.server 8080 --bind 127.0.0.1 --directory docs
```

修改源码后，用 Node.js 和 npm 重新构建。

```sh
npm ci
npm run build
```

构建脚本将 `src/` 中的场景、材质、交互、行走和室内模块打包成 `docs/campus.js`。页面和样式位于 `docs/index.html` 与 `docs/style.css`。运行所需的 WebP 贴图位于 `docs/assets/`，无须下载参考相册或视频。

## 资料与说明

这是个人制作的非官方校园三维模型。建筑尺寸、背立面、部分道路及室内布局依据可见资料估算，仅供虚拟漫游。实地通行、楼宇功能及开放情况请以校方信息为准。

- 总平面参考 [复旦大学基本建设处校园地图](https://jijian.fudan.edu.cn/c9/cb/c43607a641483/page.htm)，建筑参考校方、设计单位及摄影者的公开资料和现场观察。
- 校名与校徽参考 [复旦大学视觉识别系统](https://www.fudan.edu.cn/bsxt/)。环境材质参考 [Poly Haven](https://polyhaven.com/) 和 [ambientCG](https://ambientcg.com/view?id=DaySkyHDRI067B)。
- 使用 [Three.js](https://threejs.org/) 与 [esbuild](https://esbuild.github.io/)。[Three.js 许可](docs/THREE-LICENSE.txt)。

## 许可

本项目的原创代码和原创内容采用 [MIT + No Capture 1.1](LICENSE)（MITNC-1.1）。这是有使用条件的源码可用许可，具体条款见 [许可证全文](LICENSE) 和 [上游项目](https://github.com/the-shop/mitnc/tree/v1.1)。

第三方依赖、素材和标识的权利归各自权利人所有，按各自的许可和使用条件处理。[Three.js 的 MIT 许可](docs/THREE-LICENSE.txt) 单独保留。
