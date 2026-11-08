# HiTu 静态插画集

固定来源为 ant-design/HiTu 的 `92119663fb5e551ccab5d0b46532c0a3317e0cc8`，采用 [MIT](../LICENSE)。`manifest.json` 记录 12 幅新增原稿的路径、SHA-256 与配色绑定，`original/` 保留原始字节。

原始几何、蒙版与绘制顺序保留。生成器移除编辑器元数据，引用 ID 通过 React useId 为每个实例分配，配色绑定到已有主题 token。与原有 6 幅素材共同组成 18 幅静态插画。

运行 `node scripts/illustration/import-hitu-artwork.mjs` 生成 React 源文件，使用 `--check` 校验原稿哈希与确定性输出。

## English

Pinned source is ant-design/HiTu revision `92119663fb5e551ccab5d0b46532c0a3317e0cc8`, under [MIT](../LICENSE). `manifest.json` records original paths, SHA-256 hashes and color bindings for 12 additions. `original/` retains the exact source bytes.

Geometry, masks and paint order are preserved. The generator removes editor metadata, assigns per-instance reference IDs with React useId and binds colors to existing theme tokens. Together with the six existing assets, the collection contains 18 static illustrations.

Run `node scripts/illustration/import-hitu-artwork.mjs` to regenerate React sources, or add `--check` to verify original hashes and deterministic output.
