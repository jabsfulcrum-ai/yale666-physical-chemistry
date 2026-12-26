# YALE666 · 物理化学交互课件

[English](README.en.md) · [在线课件](https://yale666.cool/) · [117 节课表与模型索引](docs/LESSONS.md) · [制作工作流](https://github.com/jabsfulcrum-ai/textbook-to-html)

把恒温气缸的体积压到一半，压力表会怎么走？打开 [§1.1 理想气体状态方程](https://yale666.cool/?topic=1.1)，先做预测，再操作装置，对照等温线和公式。这套中文课件把三维实验、粒子运动、逐步推导、讲稿和课堂问答放在同一个演示页面里。

[![课程目录与恒温压缩缸](docs/catalog.png)](https://yale666.cool/?topic=1.1)

| 分册 | 范围 | 主题 | 幕 |
| --- | --- | ---: | ---: |
| 上册 | 绪论、第 1–6 章 · 气体、热力学、化学平衡与相平衡 | 56 | 1,097 |
| 下册 | 第 7–12 章 · 电化学、量子力学、统计热力学、界面、动力学与胶体 | 61 | 1,210 |
| **合计** | **绪论与 12 章** | **117** | **2,307** |

## 在本机运行

建议使用 Node.js 24、npm 和支持 WebGL 2 的新版 Chrome。仓库直接包含网页模型、材质、字体和可编辑的 Blender 工程。克隆和安装依赖需要联网，启动课件无需账号、密钥、Git LFS 或 Blender。

```sh
git clone https://github.com/jabsfulcrum-ai/yale666-physical-chemistry.git
cd yale666-physical-chemistry
npm ci
npm start
```

打开 [本地目录](http://127.0.0.1:5173/) 或直接进入 [§9.3 最概然分布与平衡分布](http://127.0.0.1:5173/?topic=9.3)。`npm start` 会先构建再启动预览，修改源码后按 Ctrl+C 退出并重新运行。若端口被占用，可在 macOS 或 Linux 运行 `PORT=5174 npm start`。请使用浏览器访问本地网址，直接双击 HTML 会影响模型加载。

## 上课时怎么用

- 在目录按 `/` 搜索，按 ↑ ↓ 选节，Enter 进入。可从 [§2.11 节流膨胀](https://yale666.cool/?topic=2.11) 或 [§12.11 凝胶溶胀](https://yale666.cool/?topic=12.11) 开始。
- 在课件内用 ← → 翻幕。按空格逐步演示，Shift + 空格回退。在实验页可拖动滑块或改变参数，观察仪器、数据和曲线怎样一起变化。
- `G` 总览，`N` 讲稿，`Q` 问答，`R` 资料依据，`D` 切换深浅色，`F` 全屏，Esc 关闭浮层。触屏长按课件空白处约 0.44 秒，打开四向圆盘。

## 找到源码与模型

[中英课表](docs/LESSONS.md) 提供每节的线上入口、源码和 Blender 链接。以 §1.1 为例，[主题登记表](src/publications.json) 中的 `kind` 为 `ia`，对应 [课件源码](src/ia/)。`model` 为 `gaslaw`，对应 [恒温压缩缸](model/gaslaw.blend) 与 [网页模型](assets/glb/gaslaw.glb)。

| 目录 | 内容 |
| --- | --- |
| `src/` | V2 目录、分节文案、科学计算、图解、样式和操作逻辑。多数课件用 `plan.json` 描述分幕，早期课件在 `lesson.js` 中定义。 |
| `runtime/` | 三维渲染、装置动画、粒子、首载提示及按需加载。 |
| `model/` | 118 份成品场景、建模脚本和布局参数。`input/` 另含 4 份早期装置的输入场景。 |
| `assets/` | 浏览器直接使用的 GLB、封面、HDR、材质和纹理。 |
| `original/`、`baseline/` | 入口模板、字体、图解和旧版缓存兼容资源。 |
| `tools/` | 构建、预览、模型导出、课表生成和自动检查。 |

### 修改三维装置

用 Blender 5.3 打开 `model/*.blend`，在时间轴拖动查看关键帧。场景已打包所需贴图。浏览器还会根据用户操作实时计算粒子与读数，逻辑见 `runtime/` 和对应课件目录。

- 要**从脚本重建**，在已执行 `npm ci` 的工作副本里运行 `sh tools/models.sh gaslaw`，也可用文件名主干指定其他装置。需要 POSIX shell 和 Blender 5.3，可用 `BLENDER` 指定可执行文件。脚本会重写生成的模型与相关资源，请先保存手工修改。
- 要**保留手工修改**，将自定义场景导出为 `artifacts/gaslaw.glb`，保留原节点名、层级和动画，再执行 `npm run pack:model -- gaslaw`。检查封面和网页联动后重新构建。该步骤只更新网页模型。
- 要**核对原生工程**，在根目录运行 `blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P tools/check-models.py`。可选的 `python3 model/studio.py` 用于重造环境光和纹理，需要 NumPy、Pillow。

## 构建与验证

| 命令 | 用途 |
| --- | --- |
| `npm run build` | 输出完整静态站点到 `dist/`。部署时保留目录结构和随附的第三方声明。 |
| `npm test` | 重新构建，核对两册目录、幕数、入口、资源校验值、GLB 与 Blender 文件头。 |
| `npm run test:browser` | 用本机 Chrome 验证搜索、按需加载、上下册深链接、推导回退、数值输入和手机长按。测试会拦截外部网络请求。 |
| `npm run docs` | 按目录与课件数据更新课表。 |

没有安装 Chrome 时，可运行 `npx playwright install chromium`，然后在 macOS 或 Linux 执行 `PW_CHROMIUM=1 npm run test:browser`。构建需要开发依赖，请保留默认的 `npm ci` 安装方式。

## 许可与来源

项目原创代码、课件内容和三维模型采用 [MIT 许可](LICENSE)。字体和其他第三方组件保留各自许可，详见[来源及第三方声明](THIRD_PARTY_NOTICES.md)。章节与页码对应天津大学《物理化学》第七版上下册。仓库不含教材原件、扫描页、私人工作资料或生产服务器配置。
