# Walking Man — 日常行走适配

人物来自 Poritos Roy 的 [Walking Man Character Animation](https://lottiefiles.com/free-animation/walking-man-character-animation-orpHAMNQNB)。步态参考 Haider Irshad 的 [Character Walk Using Rubber Hose](https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS)。两件原作均采用 Lottie Simple License，完整条款见 `LICENSE.txt`。

`walk-native.json` 保留 Poritos 原始 33,548 字节，SHA-256 为 `ccfb5dd7397e589e29a29f41b22449faf840bb52e669a9d711129edd577f57c0`。原始画布为 1000×1000，29.9700012207031fps。Haider 参考原稿位于相邻目录，SHA-256 为 `b09c8799dbba60e96555606ea2ccc5745060bad0ef5de0222f8aac4ddd240116`。

`motion-profile.json` 是可编辑的姿态适配参数。离线制作脚本从 Haider 原稿实际渲染的关节层级采样肩、肘、腕、身体和脚部轨迹，按 Poritos 人物比例绑定衣服、头部和肢体原画。前后肢使用同一套解剖长度，关节重叠区补齐圆滑轮廓。抬脚高度与鞋部俯仰按鞋形和腿长收敛，鞋底保持在地面平面之上。

`walk-casual.json` 是生成后可编辑的日常行走循环，25fps、30 帧。人物更直立，摆臂、交替落脚与 Haider 的日常行走同相位，人物居中。原有蓝色地面条移除。

`man-walk-sequence.json` 在循环外加入整体淡入淡出，两端各 4 帧，单次 38/25 秒、循环 30/25 秒。`poster.png` 对应第 4 帧。暂停、循环与完成行为沿用播放器接口。

运行 `node scripts/hitu/author-poritos-casual-walk.mjs` 生成循环，再通过共享的 `author-haider-transitions.mjs` 与海报生成器导出播放资源。`illustration:characters:build` 和 `illustration:characters:check` 包含这套流程。适配由 Unitary UI contributors 制作，衍生物继续使用 Lottie Simple License。

## English

The artwork comes from Poritos Roy's [Walking Man Character Animation](https://lottiefiles.com/free-animation/walking-man-character-animation-orpHAMNQNB). The gait references Haider Irshad's [Character Walk Using Rubber Hose](https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS). Both originals use Lottie Simple License. Full terms are in `LICENSE.txt`.

`walk-native.json` retains the original 33,548 bytes, SHA-256 `ccfb5dd7397e589e29a29f41b22449faf840bb52e669a9d711129edd577f57c0`. Its canvas is 1000×1000 at 29.9700012207031fps. The adjacent Haider original has SHA-256 `b09c8799dbba60e96555606ea2ccc5745060bad0ef5de0222f8aac4ddd240116`.

`motion-profile.json` contains editable adaptation parameters. Offline authoring samples shoulders, elbows, wrists, body and feet from Haider's rendered hierarchy, fitting those trajectories to Poritos's clothing, head and limb drawings. Both sides use consistent anatomical lengths, with rounded overlap contours at joints. Swing clearance and shoe pitch are fitted to the shoe shapes and leg lengths, keeping soles above the ground plane.

`walk-casual.json` is the editable generated 25fps, 30-frame cycle. The centered character uses a more upright posture and the same arm/alternating-step phases as Haider's casual walk. The original blue ground strip is removed.

`man-walk-sequence.json` adds whole-character fades of four frames each. Single playback takes 38/25 seconds and the loop takes 30/25 seconds. `poster.png` uses frame 4. Playback controls retain the player interface.

Run `node scripts/hitu/author-poritos-casual-walk.mjs` to generate the cycle, then the shared `author-haider-transitions.mjs` and poster generator to export playback assets. Both `illustration:characters:build` and `illustration:characters:check` include this pipeline. Adaptation is by Unitary UI contributors and retains Lottie Simple License.
