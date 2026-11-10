# 第五轮人物来源调查 / Fifth character-source review

第四轮 H 的未采纳记录与验证已在 `00772888` 提交。用户说明主要问题为巨型清单／屈膝构图和动作观感。本轮重点检查普通站姿或坐姿、适量道具，以及自然的人物动作，画风继续参照现有阅读学习与消息送出。

本轮分三批各检查 8 项新 Lottie 原作，共 24 项。Suhayra Sarwar 的公开主页收集到 398 个去重链接，索引有数量上限，保留为部分覆盖。源文件与姿态检查限于记录的 24 项。所有位图资源在检视前补全加载，包括 Vasili Apostolidis 的点赞徽章。另查看 Rive 的 Sugab 公开预览与说明，确认其内容为双手点赞图标。[全部来源与筛选结果](../../images/illustration-candidates/status-scenes/round-5/index.html)

本轮无新候选进入视觉选择。具体问题包括黑白／奇幻／Q 版造型、缺少人物的手部与礼花等物件、以问号／气泡为主而人物动作不足，以及奖杯跳起构图与动作不符合当前方向。SM Rony 的 Jumping Lottie animation 另外用完整 SVG 播放器检查中段六个姿态，男子躯干轮廓仍显示不完整，且人物跳出画面，与 canvas 观测一致。该项没有进入转换或接入。

任务完成与暂无结果仍有素材空缺。24 项公开 Lottie 页面均标注 Lottie Simple License，原档和 JSON 哈希及结构数据随清单保留；Rive Sugab 仅记录页面的 CC BY 标记，其许可版本未进一步核实。[来源、许可与结构](../../images/illustration-candidates/status-scenes/round-5/research.json)

## 验证范围

本阶段拥有独立来源清单、筛选说明、调查页及审计，起始工作区干净，共 8 个任务文件。全部精确路径的 dry-run 退出 0，但对新增调查页与元数据选择未知路径回退，扩展至 341 个单测文件、63 个浏览器规格及全站构建和包消费者。因此采用覆盖本阶段契约的聚焦检查。

- `.scratch/illustration-status-round-5-2026-11-10/check-research.mjs` 退出 0。24 项归档／JSON 哈希、公开页面地址及许可记录一致，来源清单均为未进入候选状态。
- 同一检查确认 25 行来源链接、390px／1440px 的页面布局、空缺提示、全部本地链接和父／子目录哈希通过，页面脚本错误为零。另行查看实际截图。
- `.scratch/illustration-status-round-5-2026-11-10/check-jump-svg.mjs` 退出 0，生成六个完整 SVG 姿态用于与 canvas 实际画面对照。
- `git diff --check` 退出 0。

本阶段仅增加来源元数据与调查页面，类型、组件、依赖、模板及规范文档输入均无变化。全量类型检查、构建、包消费者、LLM 语料生成、README 截图及无关联单测不属于受影响契约。前两轮实际媒体、渲染和许可契约验证分别保留于 `b258d01f` 与 `00772888`。

## English

The declined H review is independently committed in `00772888`. The user identified the giant checklist/crouched composition and motion quality as the main issues. This round prioritizes ordinary standing or sitting, moderate props and natural character movement, with the accepted reading and message scenes as the style references.

Three batches inspected eight new Lottie originals each, totaling 24. A bounded partial index of Suhayra Sarwar's public profile collected 398 distinct links. Source and pose inspection is restricted to the 24 recorded entries, with complete bitmap resources loaded. One additional Rive preview, Sugab, is a two-thumbs-up icon. No new candidate is shortlisted. Exclusions include incompatible character styles, icons and text, minimal character movement behind animated question marks, and trophy-jump compositions. SM Rony's jump also received a full SVG-player check at six middle poses, reproducing the incomplete male-torso contour and out-of-frame motion seen in canvas.

Completion and empty-result research remain open. Public Lottie pages specify Lottie Simple License. The ledger retains source/download links, authors, archive/JSON hashes, structure and dispositions. Sugab's page is recorded as CC BY without further verification of its version. Scope covers standalone research records, the review page, source notes and the audit.

The exact eight-path dry-run returned 0 but conservatively selected full checks for unknown research inputs. Focused validation passed all 24 archive/JSON/source records, 25 linked rows, both 390/1440px layouts, local links, the no-shortlist status, page-error checks and parent/child hashes. Full SVG poses were rendered and inspected separately. Diff whitespace checks passed. Component, type, build, package-consumer, canonical corpus and README-capture contracts have no changed inputs. Earlier media and license verification remain independently recorded in `b258d01f` and `00772888`.
