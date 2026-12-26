# 第三方声明与资料来源 / Third-party notices and sources

下列组件各自保留原许可。分发课件或静态站点时，请随附本文件和同级的 `licenses/` 目录。字体、脚本及教学参考资料的适用范围分列如下。

The components below retain their own licenses. Keep this file and its sibling `licenses/` directory with redistributed copies of the courseware or static site.

## 随课件分发的字体 / Bundled fonts

| 网页字库 / Web fonts | 字体来源 / Source family | 许可全文 / License text |
| --- | --- | --- |
| `JTText-*.woff2`, `supplement.woff2` | Noto Sans SC | [SIL Open Font License 1.1](licenses/OFL-Noto.txt) |
| `JTMono-*.woff2` | Liberation Mono, Regular and Bold | [SIL Open Font License 1.1](licenses/OFL-Liberation.txt) |
| `JTMath-*.woff2` | Liberation Serif, Regular and Italic | [SIL Open Font License 1.1](licenses/OFL-Liberation.txt) |

这些 WOFF2 文件只保留课件所需的部分字形。JTText、JTMono、JTMath 是课件使用的字体名称。新增文字时，请检查所需字形是否齐全。

These WOFF2 files are subsets. JTText, JTMono and JTMath are the font names used by the courseware. Check glyph coverage when adding text.

- Noto Sans SC — Copyright 2014–2021 Adobe, with Reserved Font Name “Source”.
- Liberation Mono and Liberation Serif — Digitized data copyright (c) 2010 Google Corporation. Copyright (c) 2012 Red Hat, Inc.

## 三维运行库 / 3D runtime

- [Three.js](licenses/three-LICENSE.txt) 0.180.0 · MIT · Copyright © 2010–2025 three.js authors. 用于 WebGL 渲染和 glTF、HDR 加载。Provides WebGL rendering and the glTF and HDR loaders.
- [MeshoptDecoder](licenses/meshoptimizer-LICENSE.txt) · MIT · Copyright (C) 2016–2024, by Arseny Kapoulkine. 网页通过 Three.js 加载其附带的 meshoptimizer 0.22 解码器。The browser uses the meshoptimizer 0.22 decoder shipped in Three.js as `three/addons/libs/meshopt_decoder.module.js`.
- [meshoptimizer](licenses/meshoptimizer-LICENSE.txt) 0.24.0 · MIT · Copyright (c) 2016–2025 Arseny Kapoulkine. 用于模型打包。Used by the model-packing tools. The linked MIT permission and warranty terms also apply to the decoder above.

## 制作工具 / Authoring tools

依赖版本见 `package-lock.json`。构建使用 esbuild 和 sharp。模型打包使用 glTF Transform 与 meshoptimizer。Playwright 用于浏览器测试。这些工具按各自软件包的许可提供。Blender 应用程序需另行安装，浏览课件时无需运行 Blender。

See `package-lock.json` for the pinned npm versions. The build uses esbuild (MIT) and sharp (Apache-2.0). Model packing uses glTF Transform core, extensions and functions (MIT) and meshoptimizer (MIT). Browser tests use Playwright (Apache-2.0). Each tool retains the license in its package. Blender is a separate application used for editing the models. Viewing lessons does not require Blender.

## 插图、数据与教材 / Figures, data and textbook references

课程章节和页码对应天津大学《物理化学》第七版上下册。教材版权归原权利人所有，仓库不含教材 PDF 或扫描页。§2.11 的四幅 SVG 以矢量图解呈现实验和数据。空气转换线按工程手册表 2-152 的近似值绘制，压力由 bar 换算为 MPa。该节保留了资料链接。早期演示的交互设计参考了[《沸点上升》](https://alchemy.jnsy.de/)。

Section and page references follow the two volumes of Tianjin University’s *Physical Chemistry*, seventh edition. The textbook remains the property of its rights holders. No textbook PDFs or scanned pages are included. The four SVG figures in §2.11 illustrate the apparatus and data. The air inversion curve uses approximate values from engineering handbook Table 2-152, with pressures converted from bar to MPa. The lesson includes the source links. The early interaction design drew inspiration from [Boiling Point Elevation](https://alchemy.jnsy.de/).

`workshop.hdr` 与五幅粗糙度图由项目的程序生成。早期部分 PNG 渲染图内嵌的 sRGB 色彩配置标有 CC0。

The project generates `workshop.hdr` and the five roughness maps procedurally. The sRGB profile embedded in legacy PNG renders is marked CC0.
