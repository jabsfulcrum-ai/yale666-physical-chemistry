# YALE666 · Interactive Physical Chemistry

[中文](README.md) · [Live course](https://yale666.cool/) · [Lesson and model index](docs/LESSONS.md) · [Authoring workflow](https://github.com/jabsfulcrum-ai/textbook-to-html)

What happens to the pressure when you halve the volume of a gas at constant temperature? Open [§1.1, The ideal gas equation](https://yale666.cool/?topic=1.1), make a prediction, move the piston, and compare the gauge with the isotherm. Each lesson brings experiments, particle motion, stepwise derivations, instructor notes and questions into one presentation.

The course and controls are in Chinese. The lesson index includes English topic names.

[![Course directory and isothermal compression apparatus](docs/catalog.png)](https://yale666.cool/?topic=1.1)

| Volume | Coverage | Lessons | Scenes |
| --- | --- | ---: | ---: |
| I | Introduction and chapters 1–6 · Gases, thermodynamics, chemical and phase equilibria | 56 | 1,097 |
| II | Chapters 7–12 · Electrochemistry, quantum mechanics, statistical thermodynamics, interfaces, kinetics and colloids | 61 | 1,210 |
| **Total** | **Introduction and 12 chapters** | **117** | **2,307** |

## Run locally

Use Node.js 24, npm and a recent Chrome browser with WebGL 2 enabled. All web models, materials, fonts and editable Blender scenes are checked into Git. Cloning and installing dependencies require a network connection. Running the course needs no account, credentials, Git LFS or Blender installation.

```sh
git clone https://github.com/jabsfulcrum-ai/yale666-physical-chemistry.git
cd yale666-physical-chemistry
npm ci
npm start
```

Open the [local directory](http://127.0.0.1:5173/) or jump to [§9.3, Most probable and equilibrium distributions](http://127.0.0.1:5173/?topic=9.3). The start command builds the site and starts a local preview. After editing, stop it with Ctrl+C and start again. If the port is busy, try `PORT=5174 npm start` on macOS or Linux. Use the local URL so the browser can load models over HTTP.

## Present a lesson

- Press `/` in the directory to search, ↑ or ↓ to select, and Enter to open. Try [§2.11, Throttling](https://yale666.cool/?topic=2.11) or [§12.11, Gel swelling](https://yale666.cool/?topic=12.11).
- Use ← and → to switch scenes. Space advances a derivation or starts an experiment. Shift + Space steps back. Adjust the sliders and compare the instrument, numerical readout and plot.
- Press `G` for the overview, `N` for notes, `Q` for questions and `R` for references. `D` changes the theme, `F` toggles full screen and Esc closes an overlay. On touchscreens, hold an empty part of the stage for about 440 ms to open the four-way menu.

## Find the source and the apparatus

The [bilingual index](docs/LESSONS.md) links each lesson to its live page, source directory and editable model. For §1.1, the [publication list](src/publications.json) maps `kind` to [ia](src/ia/) and `model` to [gaslaw.blend](model/gaslaw.blend) and [gaslaw.glb](assets/glb/gaslaw.glb).

| Path | Contents |
| --- | --- |
| `src/` | V2 directory, lesson text, calculations, diagrams, layout and controls. Most lessons use `plan.json` for scene structure. Early lessons use `lesson.js`. |
| `runtime/` | 3D rendering, animation, particles, loading feedback and on-demand resources. |
| `model/` | 118 finished scenes, build scripts and layouts. The `input/` subdirectory contains four additional source scenes for early instruments. |
| `assets/` | Web-ready GLBs, previews, HDR lighting, materials and textures. |
| `original/` and `baseline/` | Entry template, fonts, illustrations and compatibility assets for earlier cached versions. |
| `tools/` | Build, preview, model export, lesson indexing and tests. |

### Edit the apparatus

Open a file under `model/` in Blender 5.3 and scrub the timeline to inspect the animation. Required textures are packed. See `runtime/` and the lesson source for particles and measurements calculated in response to user input.

- To regenerate an instrument from scripts, run `sh tools/models.sh gaslaw` after `npm ci`. Substitute any finished scene's filename without the extension. Use a POSIX shell with Blender 5.3 on PATH or set `BLENDER` to its executable. Save manual edits first because regeneration overwrites the generated scene and related files.
- To keep manual edits, export the edited model to `artifacts/gaslaw.glb` with the original object names, hierarchy and animations intact. Run `npm run pack:model -- gaslaw` to replace the web model, then rebuild and check its cover and controls. Packing alone does not update the cover.
- To inspect all native scenes, run `blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P tools/check-models.py` at the repository root. The optional `python3 model/studio.py` regenerates the environment and texture maps and requires NumPy and Pillow.

## Build and test

| Command | Result |
| --- | --- |
| `npm run build` | Builds the static site in `dist/`. Keep the directory structure and third-party notices when distributing it. |
| `npm test` | Builds and checks both volumes, scene counts, deep links, asset hashes, GLBs and Blender file headers. |
| `npm run test:browser` | Builds and runs Chrome tests for search, lazy loading, both volumes, reversible steps, numeric input and the touch menu. External requests are blocked during the test. |
| `npm run docs` | Regenerates the lesson and model index from the course data. |

Without Chrome, run `npx playwright install chromium` and then `PW_CHROMIUM=1 npm run test:browser` on macOS or Linux. The build uses development dependencies, so keep the default `npm ci` installation.

## License and sources

The project's original code, course material and models are available under the [MIT License](LICENSE). Fonts and other third-party components retain their respective licenses. See [third-party notices and sources](THIRD_PARTY_NOTICES.md). Sections and page numbers follow Tianjin University's *Physical Chemistry*, seventh edition, volumes I and II. The repository excludes textbook files and scans, private working materials and production server configuration.
