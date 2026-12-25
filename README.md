# Motion Atlas · 身体地图

面向手机的交互式人体地图。左右拖动看不同角度，点体表位置或选部位，按不适类型查看说明、就医提示与动作视频。浏览器本地渲染，不需要账号或后端。

## 本地运行

在项目根目录执行 `npm start`，用浏览器打开 http://127.0.0.1:8080/ 。需要 Python 3。开发服务器上的髋部页面路径为 /hip.html 。页面、视频和测试都不需要安装运行时依赖。

`npm test` 使用 Node.js 检查 3D 选区、6 种感受的分流、媒体文件与髋部记录流程。

## 维护

- public/body.js 通过一组截面生成 3D 三角网格，逐像素做深度比较和区域拾取。体表和骨骼为简化示意，骨骼图层下仍按体表选取。人体的右侧在正面视图左边。
- public/map.js 管理 21 个区域、视频、分流逻辑与来源链接。头面、胸、腹仅作就医提示。练习针对成人轻度非创伤性酸胀或僵紧。使用前需阅读页面的就医提示。动作与次数不能用于诊断、术后处方或复出许可。
- public/hip.html 是独立的髋部练习记录页，使用当前站点 localStorage，最多保留 24 条。没有服务端健康数据接口、统计脚本或持久化的全身部位选择。
- public/media 有 17 段 H.264 MP4 视频。13 段为无声动画，4 段髋部视频有节拍。原始真人视频未收入项目。
- 如需重绘，安装 Node.js、FFmpeg、Noto Sans CJK 与 npm 依赖。运行 `npm run clips` 重新生成 13 段动画和所有封面。髋部源文件位于 tools/hip，需 Python 3 和 NumPy。先在该目录执行 `bash buildvid.sh`，将生成的 m1、m2、m4、m5 四个 mp4 拷贝到 public/media 再运行封面脚本。线上使用相同画面的压缩版。

## 发布

网站 https://hip.evanryuu.me/ 。只把 public 文件夹作为 Cloudflare Workers Static Assets 的静态资源上传，HTML 路径采用 auto-trailing-slash。项目没有 API 密钥，没有设置自动发布。更新前运行测试，核对站点地址及部署目标，发布后分别打开首页和 /hip 检查交互与视频。robots.txt 和页面的 noindex 只用于提示搜索引擎，不限制访问。
