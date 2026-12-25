# Motion Atlas · 身体地图

面向手机的交互式人体地图。左右拖动看不同角度，点体表位置或选部位，按不适类型查看说明、就医提示与动作视频。浏览器本地渲染，不需要账号或后端。

## 运动损伤库与视频

- [运动损伤库](https://hip.evanryuu.me/#library) 按训练动作、位置、常用名称检索 71 条信息，最多并排比较 3 项。每条链接到医学机构或文献。训练标签是检索用的场景举例，不表示发生率、诊断或因果。条目包括急症鉴别和训练后常见反应。
- [视频库](https://hip.evanryuu.me/#videos) 收录 6 段中文位置示意短片和 17 段基础动作动画。另附牛津大学医院和巴斯皇家联合医院共 12 条 YouTube 链接，第三方视频未复制到仓库。
- 分享链接例子有 [肩部](https://hip.evanryuu.me/#library/shoulder)、[髋部定位](https://hip.evanryuu.me/#watch/guide-hip)、[髋外展](https://hip.evanryuu.me/#watch/m4)。站内搜索和对比只在当前页面内存中处理。分享链接可能保留部位或视频编号。
- 位置讲解用来描述症状。没有经过临床验证的自诊模型，不给受伤者推算诊断概率。急性肿痛、麻木、关节锁住等情况仅提供安全分流与资料浏览，不提供训练处方。
- 医院视频目录见 [Oxford University Hospitals](https://www.ouh.nhs.uk/physiotherapy/outpatients/videos/) 和 [Royal United Hospitals Bath](https://ruh.nhs.uk/patients/services/physiotherapy/OP_outpatient_service.asp?menu_id=1)。

## 本地运行

在项目根目录执行 `npm start`，用浏览器打开 http://127.0.0.1:8080/ 。需要 Python 3。开发服务器上的髋部页面路径为 /hip.html 。页面、视频和测试都不需要安装运行时依赖。

`npm test` 使用 Node.js 检查 3D 选区、6 种感受的分流、媒体文件与髋部记录流程。

## 维护

- public/body.js 通过一组截面生成 3D 三角网格，逐像素做深度比较和区域拾取。体表和骨骼为简化示意，骨骼图层下仍按体表选取。人体的右侧在正面视图左边。
- public/map.js 管理 21 个区域、视频、分流逻辑与来源链接。头面、胸、腹仅作就医提示。练习针对成人轻度非创伤性酸胀或僵紧。使用前需阅读页面的就医提示。动作与次数不能用于诊断、术后处方或复出许可。
- public/hip.html 是独立的髋部练习记录页，使用当前站点 localStorage，最多保留 24 条。没有服务端健康数据接口、统计脚本或持久化的全身部位选择。
- public/media 除位置讲解外，另有 17 段 H.264 MP4 视频。13 段为无声动画，4 段髋部视频有节拍。原始真人视频未收入项目。
- 如需重绘，安装 Node.js、FFmpeg、Noto Sans CJK 与 npm 依赖。运行 `npm run clips` 重新生成 13 段动画和所有封面。髋部源文件位于 tools/hip，需 Python 3 和 NumPy。先在该目录执行 `bash buildvid.sh`，将生成的 m1、m2、m4、m5 四个 mp4 拷贝到 public/media 再运行封面脚本。线上使用相同画面的压缩版。

- public/conditions.js 存储带出处的条目。public/explore.js 管理搜索、对比、视频播放和章节。使用 node tools/landmarks.js 可重绘六段位置讲解及其封面，依赖同上，画面为简化示意，不按真实比例。
- 发布前检查 npm test、手机和桌面站内跳转、视频播放、来源链接以及急性肿痛分支。修改医疗内容需重新核对原文，推荐由运动医学或康复专业人员复核。

## 发布

网站 https://hip.evanryuu.me/ 。只把 public 文件夹作为 Cloudflare Workers Static Assets 的静态资源上传，HTML 路径采用 auto-trailing-slash。项目没有 API 密钥，没有设置自动发布。更新前运行测试，核对站点地址及部署目标，发布后分别打开首页和 /hip 检查交互与视频。robots.txt 和页面的 noindex 只用于提示搜索引擎，不限制访问。
