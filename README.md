# Motion Atlas · 运动解剖与康复指南

面向健身爱好者、力量训练者与运动人群的交互式运动解剖和康复科普应用。通过 3D 人体模型定位疼痛区域，结合训练动作、发生阶段与疼痛特征，浏览解剖机制、常见运动损伤鉴别线索、训练期替代思路、渐进康复路径与动作示范。纯浏览器端静态运行，无需账号、无后端、无第三方追踪。

## 核心功能

- **身体地图（`#map`）**：可 360° 旋转的 3D 人体模型（肌肉、体表与骨骼三种图层，21 个部位可点选），支持按精细子区域、诱发训练动作、疼痛发生阶段与疼痛性质梳理线索，并清晰区分临床评估建议、知识科普浏览与低负荷起步练习。
- **[肌筋膜线路](https://hip.evanryuu.me/#lines/back)** 支持逐段查看浅背线、浅前线、体侧线、手臂浅前线、手臂浅背线和后功能线。图中以一侧的关键位置示意走向，肌群经过简化。参见 [Anatomy Trains](https://www.anatomytrains.com/) 和 [Wilke 等人的系统综述](https://pubmed.ncbi.nlm.nih.gov/26281953/)。线路数据不参与疼痛筛查。
- **运动损伤库与独立详情页（`#library` / `#condition/<id>`）**：收录 **80 条**全身运动损伤与常见问题，支持中英文、别名、部位、动作及处理优先级检索，最多 3 项并排 6 维横向对比。每条独立指南涵盖解剖结构、健身诱因、鉴别对比、安全自我观察、训练调整与替代动作、分阶段康复路径、恢复标准、红旗就医提示及 JOSPT / BJSM / AAOS / NHS / HSS / Cleveland Clinic / PubMed 原文链接。
- **视频与解剖讲解库（`#videos` / `#watch/<id>`）**：收录 6 段带章节同步要点条的疼痛位置讲解短片、17 段基础动作动画示范及 12 条 NHS 医院真人示范外部链接。
- **髋部渐进自测与本地训练记录（`/hip`）**：围绕髋前夹痛与蹲起恢复设计的 4 步低负荷自测与跟练流程，支持次晨反应追踪，记录仅保存于当前浏览器 `localStorage`（`hip-first-zh-v1`，最多 24 条）。

## 本地运行与测试

```bash
npm start   # 启动本地静态服务器：http://127.0.0.1:8080/
npm test    # 运行 3D 拾取、80 条数据完整性、安全分流与髋部记录全套测试
```

## 目录结构

- `public/index.html`、`public/hip.html`：主应用与髋部渐进跟练页
- `public/theme.css`：全站统一的深色设计系统与响应式样式
- `public/body.js`：程序化肌肉和骨骼网格、WebGL 绘制、软件渲染与点选检测
- `public/data/lines.js`、`public/atlas.css` 记录线路坐标与各段说明，定义浏览界面样式
- `public/data/regions.js`、`public/data/media.js`：解剖区域、四维筛选配置、分流建议与视频元数据
- `public/data/conditions-{upper,trunk,knee,ankle}.js` + `public/conditions.js`：按解剖大区分片维护的 80 条深度运动医学知识库
- `public/map.js`、`public/explore.js`、`public/hip.js`：身体地图交互、损伤库/详情页/对比/播放页及髋部训练记录模块
- `tools/`：视频动画与位置讲解生成脚本（重绘需 Node.js、FFmpeg、`@napi-rs/canvas` 与 Noto Sans CJK 字体）
- `tests/`：自动化校验套件

## 持续集成和发布

Cloudflare Workers Builds 监听本仓库的 `main` 分支。推送或合并后，Cloudflare 在仓库根目录安装依赖，先运行 `npm test`，通过后再执行 `npm run deploy`。其他分支和未合并的 PR 不会发布到生产环境。

- [生产站点](https://hip.evanryuu.me/) 使用 Worker `hip-motion`，只上传 `public/`。部署目标及 HTML 路径处理方式见 [cloudflare.config.ts](cloudflare.config.ts)。
- 触发器 `Motion Atlas production` 位于 Cloudflare 控制台的 Workers & Pages → hip-motion → Settings → Builds。凭据由 Cloudflare 管理，无需在 GitHub 保存密钥。
- 在 hip-motion 的 Builds 中按提交号查看执行日志。失败后修复并推送，或重试原构建。需要回滚时，在 Deployments 中选择上一个正常版本。
- 本地可运行 `npm test`。安装开发依赖后用 `npm run deploy -- --dry-run` 检查打包。直接运行 `npm run deploy` 会发布生产版本。
