# Hitu 产品场景拆层

云端、柱状图表、护盾和已读信息原画来自 ant-design/HiTu 固定版本 `92119663fb5e551ccab5d0b46532c0a3317e0cc8`，使用 [MIT](../LICENSE)。`manifest.json` 记录原始路径、SHA-256 与各部件的几何索引，`original/` 保留下载字节。

`parts.tsx` 由 `node scripts/illustration/import-scene-artwork.mjs` 生成，`--check` 校验确定性。几何和祖先变换保持原样，每个实例隔离 SVG 引用 ID，颜色映射到现有主题 token。`artwork.tsx` 编排上传、分析、安全检查与消息送达，勾选、扫描带、上传箭头和提示标记由 Unitary UI contributors 于 2026 年绘制，使用 MIT。信封后片、信件、前片分别维护绘制顺序，护盾扫描使用原稿内轮廓的 alpha 蒙版。

## English

Cloud, bar chart, shield and read-message drawings come from ant-design/HiTu revision `92119663fb5e551ccab5d0b46532c0a3317e0cc8` under [MIT](../LICENSE). `manifest.json` records original paths, SHA-256 hashes and geometry indices. `original/` preserves downloaded bytes.

`node scripts/illustration/import-scene-artwork.mjs` generates `parts.tsx`; `--check` verifies deterministic output. Geometry and ancestor transforms are preserved, SVG IDs are isolated per instance and colors use existing theme tokens. `artwork.tsx` sequences uploading, analytics, security checks and message delivery. Unitary UI contributors authored the check marks, scanning band, upload arrow and annotation in 2026 under MIT. Envelope back, letter and front have separate paint order. Scanning uses the original shield interior as an alpha mask.
