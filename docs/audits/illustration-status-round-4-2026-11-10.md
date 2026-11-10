# 第四轮人物状态审阅 / Fourth character-state review

用户未采纳 H，进一步指出主要问题为巨型清单／屈膝构图及动作观感。下一轮重点调整构图和动作方向。

第三轮 G 未采纳记录已在 `b258d01f` 独立提交。本轮继续以现有阅读学习和消息送出为画风参照，检查两批各 8 项新原作，并补全两项此前未完整加载的图片素材后重新检视。共 18 项来源，其中 16 项为新来源。[来源、许可、结构和筛选理由](../../images/illustration-candidates/status-scenes/round-4/research.json)

Abdul Latif 的公开主页收集到 1384 个去重作品链接，索引有数量上限，保留为部分覆盖。该作者有多套画风，仍逐项检视人物造型。新检查的疑问人物多为卡通儿童、头像或机器人；清单和文档作品也包含等距平台、固定人物与办公场景。重新加载后的 Hussein 人物为静态小人和头顶乱线，gritstone 人物为整体移动的静态位图，两项均不适合当前人物动作要求。

H 为 Md. Imam Hossain 的 Business plan，公开页面采用 Lottie Simple License FL 9.13.21。原作为 1200 × 1200、30fps、180 帧、6 秒，红衣人物以手臂、躯干和屈膝配合逐项勾选清单，末尾清单复位。完整原档和 JSON 保留，位图、表达式、文字图层及外部字体均为零。本轮仅提交原作审阅，单次完成段落和保持终态需要在获选后的接入阶段确定。[原作与对照](../../images/illustration-candidates/status-scenes/round-4/SOURCE.md)

预览按原比例居中至 512 × 512，分别为原速 6 秒、四分之一速度 24 秒和十轮完整循环 60 秒。海报使用可见第 0 帧。页面以现有阅读和消息海报直接对照人物与配色。暂无结果仍无合适人物候选。

## 验证范围

本阶段拥有独立候选审阅媒体、双语署名和研究审计，起始工作区干净。精确路径 dry-run 退出 0，对新增媒体保守回退至 341 个单测文件、63 个浏览器规格及全站构建和包消费者。该选择超出候选审阅所影响的契约，采用下列聚焦验证。

- `.scratch/illustration-status-round-4-2026-11-10/check-assets.py` 退出 0。原档哈希、原始 JSON 字节一致性、纯矢量结构、6 秒区间、海报可见性及全部 79 个审阅文件哈希通过。
- `.scratch/illustration-status-round-4-2026-11-10/check-review.mjs` 退出 0。三段视频分别以 6 秒、24 秒和 60 秒实际播放至结束，三种模式切换和 390px／1440px 布局均通过。
- 完整和轻量 canvas 播放器抽样 64 帧，最大通道差和变化像素均为零。另行查看动作姿态序列和两个视口的截图，评价人物、遮挡与构图。
- `node node_modules/vitest/vitest.mjs run tests/license-contract.test.ts` 退出 0，10 项许可契约通过。
- `git diff --check` 退出 0。

收到未采纳反馈后，H 的状态与双视口页面再次通过检查，全部资源哈希和 10 项许可契约再次通过。

规范组件、依赖、模板和规范文档输入均无变化，类型检查、构建、包消费者、LLM 语料生成和 README 截图不属于本阶段受影响契约。用户视觉选择与自动验证结果分别记录，H 已标为未采纳，暂无结果仍有素材空缺。

## English

The declined G review is independently committed in `b258d01f`. This round inspects two batches of eight new originals and revisits two previously incomplete image-backed sources, totaling 18 entries. The accepted reading and message scenes remain the style references. A partial index of Abdul Latif's public profile collected 1384 distinct links with a bounded crawl. His work spans multiple character styles, requiring individual visual inspection.

The user declined H, identifying the giant checklist/crouched composition and motion quality as the main issues. The next round focuses on composition and movement.

H is Business plan by Md. Imam Hossain under Lottie Simple License FL 9.13.21. It spans 180 frames at 30fps on a 1200 × 1200 canvas, six seconds. A red-shirted adult character completes a checklist with coordinated arm, torso and bent-leg motion before the source reset. The complete archive and unchanged source JSON accompany the review. Bitmap, expression, text-layer and external-font counts are zero. Review retains the complete action. A complete confirmation segment and held terminal pose require a separate integration stage after visual selection.

Previews are proportional centered 512 × 512, spanning six, 24 and 60 seconds for original-speed, quarter-speed and ten complete repeats. The visible poster uses frame 0. Both accepted references appear on the review page. Empty-result research remains open. Revisited image-backed sources have fully loaded images, exposing a static tiny cartoon figure and a whole-image bobbing character respectively. Neither is shortlisted. Scope covers standalone review media, bilingual attribution and the audit.

All three videos played to completion. Both viewport layouts and 64 full/light-renderer frame comparisons passed with zero changed pixels. Source archive/JSON identity, poster visibility, the six-second range and all 79 review-file hashes passed, along with ten license contracts. Exact-path dry-run returned 0 but selected broad checks for unknown research-media paths. Focused checks cover this review-only change. Component, build, package-consumer, canonical corpus and README capture contracts have no changed inputs. Visual selection is recorded separately from technical checks. H remains declined.
