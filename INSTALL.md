# Installing Project Anonymous

Full step-by-step setup guide for **Project Anonymous**, the all-in-one local AI studio for chat, images, video, music, 3D and a coding agent. It covers the desktop app, the browser dev mode, the mobile builds, and every built-in and bundled connector.

- [1. What you are installing](#1-what-you-are-installing)
- [2. Hardware and OS prerequisites](#2-hardware-and-os-prerequisites)
- [3. Get the source](#3-get-the-source)
- [4. Quick setup with the setup scripts](#4-quick-setup-with-the-setup-scripts)
- [5. Manual setup](#5-manual-setup)
- [6. Configure `.env`](#6-configure-env)
- [7. Run it](#7-run-it)
- [8. Built-in connectors](#8-built-in-connectors)
- [9. Bundled connectors in `connectors/`](#9-bundled-connectors-in-connectors)
- [10. Production builds](#10-production-builds)
- [11. Verify the install](#11-verify-the-install)
- [12. Troubleshooting](#12-troubleshooting)

---

## 1. What you are installing

| Part | Where | What it is |
|------|-------|------------|
| Desktop app | `src/` (React 19, TypeScript, Vite 8) and `src-tauri/` (Tauri v2, Rust) | The main app: Chat, Create, Code and Agent tabs |
| Browser dev mode | `npm run dev` | The same UI in a browser at `http://localhost:5273`, with the local dev server in `dev-server/`. Tauri-only features (native installs, auto-update, full filesystem access) do not work here |
| Built-in engine | `scripts/build-llama.sh`, sources in `connectors/llama.cpp` | A `llama.cpp` `llama-server` shipped next to the desktop app as a sidecar |
| Phone app | `src-tauri/gen/android`, `src-tauri/gen/apple`, `mobile-client/` | The Android / iPhone build, plus the phone web client that `src-tauri/build.rs` embeds so a phone can reach the desktop app |
| Bundled connectors | `connectors/` | Source snapshots of the 18 media, engine and agent projects the app uses (see [section 9](#9-bundled-connectors-in-connectors)) |

The desktop app installs most connectors itself, on demand, from its Settings and Create panels: pinned revisions, checksum-verified downloads, and its own private Python 3.12. The copies in `connectors/` let you build or run those projects by hand or offline, and see exactly what is bundled.

## 2. Hardware and OS prerequisites

### Hardware

| Use | Minimum | Comfortable |
|-----|---------|-------------|
| Chat with local models | 8 GB RAM, any modern CPU | 16 GB RAM, a GPU with 6 GB+ VRAM |
| Images (ComfyUI on Windows/Linux, MLX on Mac) | GPU with 6 GB VRAM | 8-12 GB VRAM |
| Video, music (ACE-Step), 3D | GPU with 8-12 GB VRAM | 12 GB+ VRAM |
| Disk | About 10 GB for the app, engine and one chat model | 50 GB+ with image, video, music and 3D models |

Apple Silicon Macs use unified memory; 16 GB or more is recommended for media work.

### Operating systems

- **Windows 10 / 11 (x64)**
- **Linux x64** (AppImage, .deb, .rpm). Linux ARM64 builds from source.
- **macOS 14 or newer on Apple Silicon.** Intel Macs are not supported.
- **Android 7.0+ (arm64)** and **iPhone** for the phone app.

### Tools

| Tool | Needed for | Notes |
|------|-----------|-------|
| **Git** | Cloning and updates | `setup.ps1` / `setup.bat` install it with winget on Windows if missing |
| **Node.js 22 or newer** and npm | Everything JavaScript | `package.json` requires `node >= 22` and `.nvmrc` says `22`. The setup scripts accept 18+, but use 22 |
| **Rust 1.95 or newer** (rustup, Cargo) | Desktop and phone builds (Tauri) | Not needed for browser dev mode |
| **CMake and a C++ toolchain** | Building the built-in engine with `scripts/build-llama.sh`, and some 3D Python extensions | Windows and Linux also need the **Vulkan SDK** for the engine; Linux ARM64 needs GCC 14+ |
| **Python** | Only manual connector installs | The app downloads its own private Python 3.12 for the connectors it installs. Manual installs: ComfyUI needs Python 3.10+, ACE-Step 1.5 and the MLX engines 3.11+, musubi-tuner 3.10 to 3.12, TripoSR 3.8+ |
| **Platform libraries** | Tauri desktop builds | See below |

Platform build dependencies for Tauri:

- **Windows:** Microsoft C++ Build Tools ("Desktop development with C++") and the WebView2 runtime (preinstalled on Windows 11).
- **macOS:** Xcode Command Line Tools (`xcode-select --install`).
- **Linux (Debian/Ubuntu):**

  ```bash
  sudo apt-get update
  sudo apt-get install -y libwebkit2gtk-4.1-dev libayatana-appindicator3-dev librsvg2-dev \
    patchelf libgtk-3-dev libsoup-3.0-dev libjavascriptcoregtk-4.1-dev libxdo-dev \
    build-essential curl wget file cmake
  ```

- **Android builds:** JDK 17 and the Android SDK/NDK (see `mobile-docs/BAUEN.md`). **iPhone builds:** macOS with Xcode.

Optional: [Ollama](https://ollama.com/) or [LM Studio](https://lmstudio.ai/) if you prefer them to the built-in engine, and a current NVIDIA driver for CUDA acceleration.

## 3. Get the source

```bash
git clone https://github.com/mcontwitter-glitch/project-anonymous.git
cd project-anonymous
```

The 18 bundled connectors are already inside `connectors/`. There are no submodules to fetch.

## 4. Quick setup with the setup scripts

The setup scripts prepare **browser dev mode**. They check (and on Windows install) Node.js and Git, offer to install Ollama, run `npm install`, offer to download a starter chat model (`mannix/llama3.1-8b-abliterated:q5_K_M`, about 5.7 GB) when Ollama has none, and start the dev server at `http://localhost:5273`.

### Linux and macOS: `setup.sh`

```bash
chmod +x setup.sh
./setup.sh
```

It asks you to confirm developer setup, checks Node.js and Git, asks whether to install Ollama if it is missing, starts Ollama, installs dependencies and starts the app.

### Windows PowerShell: `setup.ps1`

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\setup.ps1
```

Installs Node.js LTS, Git and Ollama through `winget` when missing (restart PowerShell and rerun if Node.js or Git was just installed), installs dependencies, creates a **Project Anonymous** desktop shortcut that points at `start.bat`, and opens `http://localhost:5273`.

### Windows Command Prompt: `setup.bat`

Double-click `setup.bat` or run it from `cmd`. It runs the same setup through PowerShell.

### Starting again later (Windows)

- `start.bat` starts Ollama if needed, starts `npm run dev` in the background and opens `http://localhost:5273`.
- `update.bat` runs `git pull origin master` and `npm install`. If your clone's branch tracks `main`, run `git pull origin main && npm install` instead.

## 5. Manual setup

```bash
# 1. Install dependencies
npm install

# 2. Optional: copy the environment template
cp .env.example .env        # Windows: copy .env.example .env

# 3. Browser dev mode
npm run dev                 # http://localhost:5273
```

For the desktop app, install Rust and the platform libraries from [section 2](#tools), then provide the built-in engine sidecar. The Rust build stops without it, because a Tauri `externalBin` must exist:

```bash
scripts/build-llama.sh          # builds the engine for this machine
scripts/build-llama.sh --check  # checks that the built engine starts
```

This writes `src-tauri/bin/lu-llama-server-<target-triple>[.exe]` (your triple is printed by `rustc -vV | grep host`) and, on Windows and Linux, the companion libraries under `src-tauri/resources/llama/<triple>/`. You can instead copy the engine out of an installed release build, as described in [CONTRIBUTING.md](CONTRIBUTING.md). Empty placeholder files let `cargo check` pass, but the engine will not start.

Then:

```bash
npm run tauri:dev
```

## 6. Configure `.env`

`.env.example` has one optional setting:

```bash
# Path to your ComfyUI installation (optional, for image/video generation)
# COMFYUI_PATH=C:\path\to\your\ComfyUI
```

Uncomment `COMFYUI_PATH` and point it at an existing ComfyUI folder if you already have one. Otherwise leave it unset: the desktop app finds or installs ComfyUI itself. Never commit `.env`; it is gitignored.

Other development variables:

| Variable | Effect |
|----------|--------|
| `LU_DEV_PORT` | Dev server port (default `5273`), for running a second dev server |

Provider API keys (OpenAI, Anthropic, OpenRouter, Groq, Together, DeepSeek, Mistral, Brave Search, Hugging Face token) are entered in the app's **Settings**, not in `.env`.

## 7. Run it

| Command | What it does |
|---------|--------------|
| `npm run dev` | Browser dev mode at `http://localhost:5273` |
| `npm run tauri:dev` | Desktop app with hot reload (needs Rust and the engine sidecar) |
| `npm run dev:mobile` | Phone UI build target in the browser |
| `npm run build` | Production web build into `dist/` |
| `npm run build:mobile` | Production phone web build |
| `npm run preview` | Serve the production web build locally |
| `npm run tauri:build` | Desktop installers (see [section 10](#10-production-builds)) |

### First launch

1. The setup wizard looks for an AI engine already running on the machine and offers to install the built-in engine if there is none. It does the same for ComfyUI.
2. Open the model manager, pick a model marked as fitting your hardware and download it.
3. Use **Chat**, **Create**, **Code** and **Agent**.

### Mobile client

- **Android:** build with `npx tauri android build --apk --target aarch64` (needs JDK 17 and the Android SDK/NDK), or install the APK from Releases. `npx tauri android dev` runs it on a device or emulator.
- **iPhone:** the Xcode project is checked in under `src-tauri/gen/apple`. Build it from Xcode or with `npx tauri ios build` (signing needs an Apple developer team).
- **Phone web client:** `mobile-client/` is the remote page a phone opens to reach the desktop app over your LAN or a Cloudflare tunnel. The Rust build embeds it. Pair the phone with the QR code and passcode from the desktop app's remote access settings (off by default).
- `npm run dev:mobile` previews the phone UI in a desktop browser.

## 8. Built-in connectors

These are part of the app itself. Most are detected or installed from the UI.

### Chat engines and providers

The app detects twelve local engines and lists them instead of installing a second one:

| Engine | Default address |
|--------|-----------------|
| **Project Anonymous Engine** (built-in `llama.cpp` `llama-server`) | `127.0.0.1:8127` (moves to a free port if taken) |
| **Ollama** | `http://localhost:11434` |
| **LM Studio** | `http://localhost:1234` |
| Jan, GPT4All, KoboldCpp, llama.cpp server, vLLM, LocalAI, text-generation-webui, TabbyAPI, Aphrodite, SGLang | Detected automatically on their default ports |

- **Ollama:** install from https://ollama.com, run `ollama serve`, then `ollama pull <model>`. The setup scripts can do this for you.
- **LM Studio:** install it, download a model, and start its local server on port 1234.
- **llama.cpp server:** run `llama-server -m model.gguf`, for example from a build of `connectors/llama.cpp` (see [section 9](#llamacpp)).
- **Cloud providers (optional, your own keys):** OpenAI, Anthropic, OpenRouter, Groq, Together, DeepSeek, Mistral, or any OpenAI-compatible base URL. Add them in Settings.
- **Local API:** Settings can expose every local model on one OpenAI-compatible address behind a token, for other coding tools.

### Images and video: ComfyUI

On Windows and Linux, Create uses ComfyUI (default `http://localhost:8188`). The app installs, starts, repairs and updates it, including the video node packs. On Apple Silicon Macs, Create uses the MLX engines instead of ComfyUI.

### MCP tools and plugins

Add your own MCP servers under **Settings → Agent (MCP)**; plugins are toggled in the composer. The bundled REA plugin (`connectors/rea-agents`) is an MCP server for reverse engineering. Every tool call passes a permission gate you control.

### Web search

Agent web search tries Exa, You.com, SearXNG, DuckDuckGo and Wikipedia in turn. In Settings you can prefer one provider: your own **SearXNG** on `localhost:8888`, DuckDuckGo, or **Brave** with your Brave key.

### Voice and speech

- **Dictation:** faster-whisper, plus Parakeet.
- **Read aloud:** Piper.
- **Voice (Beta):** spoken conversation using Whisper and Pocket TTS through Pipecat. Needs a microphone, a chat model and local mode. Install it from the Voice setup in the app, which fetches its own Python, packages and models (about 0.7 GB) and checks them against checksums. See [VOICE.md](VOICE.md).

### Computer control (Beta)

A model looks at the screen and uses the mouse and keyboard in apps you approve. It is off until you switch it on. On macOS, grant Accessibility and Screen Recording in System Settings. See [COMPUTER-CONTROL.md](COMPUTER-CONTROL.md).

### Create lanes backed by bundled connectors

| Lane | Connector | Platform |
|------|-----------|----------|
| Music | ACE-Step 1.5 | Windows, Linux, macOS |
| 3D models from an image | TripoSR, Stable Fast 3D | Windows, Linux, macOS |
| Video on Mac | mlx-video, ltx-2-mlx | Apple Silicon |
| Character Studio training | musubi-tuner | Windows, Linux (NVIDIA) |

Install these from the matching Create panel; the app downloads pinned sources into its own environment.

## 9. Bundled connectors in `connectors/`

All 18 are source snapshots with their own licenses, kept in each folder. The manual installs below are optional; the desktop app installs what it needs by itself.

| # | Folder | What it is |
|---|--------|------------|
| 1 | `connectors/ComfyUI` | Image and video generation backend |
| 2 | `connectors/ComfyUI-AnimateDiff-Evolved` | ComfyUI node pack: AnimateDiff animation |
| 3 | `connectors/ComfyUI-CogVideoXWrapper` | ComfyUI node pack: CogVideoX video |
| 4 | `connectors/ComfyUI-FramePackWrapper` | ComfyUI node pack: FramePack video |
| 5 | `connectors/ComfyUI-PyramidFlowWrapper` | ComfyUI node pack: Pyramid Flow video |
| 6 | `connectors/ComfyUI-Allegro` | ComfyUI node pack: Allegro video |
| 7 | `connectors/ComfyUI-VideoHelperSuite` | ComfyUI node pack: video load and combine helpers |
| 8 | `connectors/ComfyUI-RMBG` | ComfyUI node pack: background removal |
| 9 | `connectors/ComfyUI-GGUF` | ComfyUI node pack: GGUF quantized models |
| 10 | `connectors/comfyui_controlnet_aux` | ComfyUI node pack: ControlNet preprocessors |
| 11 | `connectors/llama.cpp` | LLM inference engine (built-in engine, GGUF models) |
| 12 | `connectors/ACE-Step-1.5` | Music generation |
| 13 | `connectors/TripoSR` | Image to 3D mesh |
| 14 | `connectors/stable-fast-3d` | Image to 3D mesh with UV textures |
| 15 | `connectors/ltx-2-mlx` | LTX-2 video on Apple Silicon (MLX) |
| 16 | `connectors/mlx-video` | Video generation on Apple Silicon (MLX) |
| 17 | `connectors/musubi-tuner` | LoRA and character training |
| 18 | `connectors/rea-agents` | REA reverse-engineering CLI and MCP server |

### ComfyUI

```bash
cd connectors/ComfyUI
python -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py                   # http://127.0.0.1:8188
```

If `requirements.txt` does not pull a PyTorch build that matches your GPU, install the right one first (see `connectors/ComfyUI/README.md`). Then set `COMFYUI_PATH` in `.env` to this folder, or let the app detect it.

### ComfyUI custom node packs (9)

Put each pack in ComfyUI's `custom_nodes` folder and install its requirements with ComfyUI's Python:

```bash
cd connectors/ComfyUI/custom_nodes
for p in ComfyUI-AnimateDiff-Evolved ComfyUI-CogVideoXWrapper ComfyUI-FramePackWrapper \
         ComfyUI-PyramidFlowWrapper ComfyUI-Allegro ComfyUI-VideoHelperSuite \
         ComfyUI-RMBG ComfyUI-GGUF comfyui_controlnet_aux; do
  cp -r "../../$p" .
  [ -f "$p/requirements.txt" ] && pip install -r "$p/requirements.txt"
done
```

On Windows, copy the nine folders into `connectors\ComfyUI\custom_nodes\` and run `pip install -r requirements.txt` in each one that has the file. Restart ComfyUI and check its log for import errors. Model weights go where each pack's README says. The desktop app installs these packs itself when a video lane needs them.

### llama.cpp

```bash
cd connectors/llama.cpp
cmake -B build
cmake --build build --config Release -j
./build/bin/llama-server -m /path/to/model.gguf      # default port 8080
```

Add `-DGGML_CUDA=ON` (NVIDIA) or `-DGGML_VULKAN=ON` for GPU acceleration; macOS builds use Metal by default. To build the engine sidecar the desktop app ships, use `scripts/build-llama.sh` from the repo root instead.

### ACE-Step-1.5

Needs Python 3.11 or 3.12. A CUDA GPU is recommended; MPS, ROCm, Intel XPU and CPU also work.

```bash
cd connectors/ACE-Step-1.5
uv sync                          # install uv first: https://docs.astral.sh/uv/
uv run acestep                   # Gradio UI
# or the helper scripts:
./start_gradio_ui.sh             # Linux (CUDA)
./start_gradio_ui_macos.sh       # macOS Apple Silicon (MLX)
# Windows: start_gradio_ui.bat
```

### TripoSR

```bash
cd connectors/TripoSR
python -m venv venv && source venv/bin/activate
pip install torch                # pick the build for your platform: https://pytorch.org/get-started/locally/
pip install --upgrade setuptools
pip install -r requirements.txt  # compiles torchmcubes, needs a C++ compiler
python run.py examples/chair.png --output-dir output/
```

### stable-fast-3d

```bash
cd connectors/stable-fast-3d
python -m venv venv && source venv/bin/activate
pip install -U setuptools==69.5.1 wheel
pip install torch                # pick the build for your platform
pip install -r requirements.txt  # builds texture_baker and uv_unwrapper, needs a C++ compiler
python run.py demo_files/examples/animal_character.png --output-dir output/
```

The model weights are gated on Hugging Face: accept the license there and log in with `huggingface-cli login`, or add your token in the app's Settings when the app installs it. On Windows you need Visual Studio 2022 build tools. macOS (MPS) support is experimental.

### ltx-2-mlx

Apple Silicon only. Needs Python 3.11+, ffmpeg, and 16 GB+ of unified memory (32 GB recommended).

```bash
cd connectors/ltx-2-mlx
uv sync --all-extras
uv run ltx-pipelines-mlx --help
```

### mlx-video

Apple Silicon only. Needs Python 3.11+.

```bash
cd connectors/mlx-video
python -m venv .venv && source .venv/bin/activate
pip install .
```

See `connectors/mlx-video/README.md` for the generation commands for LTX-2 and Wan models.

### musubi-tuner

Needs Python 3.10 to 3.12 and PyTorch 2.5.1 or newer. Training wants an NVIDIA GPU.

```bash
cd connectors/musubi-tuner
python -m venv venv && source venv/bin/activate
pip install torch torchvision --index-url https://download.pytorch.org/whl/cu124
pip install -e .
```

The app's Character Studio installs and drives this trainer for you.

### rea-agents

Needs Node.js 22.x (>= 22.19), 24.x (>= 24.11) or 26+, plus npm. The bundled copy includes its built `dist/`, so it runs straight from the folder:

```bash
cd connectors/rea-agents
node scripts/rea.mjs --help
```

To register it as an MCP server in the coding agents it supports, run `npx rea-agents setup` (published package) or add `node <repo>/connectors/rea-agents/scripts/rea.mjs mcp` as a stdio server by hand. Inside Project Anonymous, enable the REA plugin in the composer. Some analyses need extra tools you install yourself, such as Ghidra (found through `GHIDRA_INSTALL_DIR` or the PATH).

## 10. Production builds

### Web build

```bash
npm run build          # output in dist/
npm run preview        # serve it locally
npm run build:mobile   # phone web build
```

### Desktop installers (Tauri)

Build the engine sidecar first ([section 5](#5-manual-setup)), then:

```bash
npm run tauri:build
```

Output goes to `src-tauri/target/release/bundle/`:

- **Windows:** NSIS `*-setup.exe` and `.msi`
- **Linux:** `.AppImage`, `.deb`, `.rpm`. Linux ARM64: `npm run tauri build -- --config src-tauri/tauri.linux-aarch64.conf.json --bundles deb`
- **macOS (Apple Silicon):** `.app` and `.dmg`

To build only some bundles, pass them through, for example `npm run tauri build -- --bundles deb,appimage`.

### Phone builds

```bash
npx tauri android build --apk --target aarch64
npx tauri ios build
```

## 11. Verify the install

```bash
node -v                 # v22 or newer
npm run typecheck       # tsc -b, no errors
npm run lint            # eslint
npm test                # vitest unit tests
npm run build           # production web build succeeds
```

Then start the app (`npm run dev` or `npm run tauri:dev`) and check:

1. The UI loads at `http://localhost:5273` (dev) or in the desktop window.
2. The setup wizard or Settings lists an engine: the built-in engine, Ollama (`curl http://localhost:11434/api/tags`) or LM Studio (`curl http://localhost:1234/v1/models`).
3. A chat model answers.
4. For images, ComfyUI answers at `http://localhost:8188` on Windows or Linux.
5. `ls connectors | wc -l` prints `18`.

## 12. Troubleshooting

| Problem | Fix |
|---------|-----|
| `npm install` fails or warns about the Node version | Use Node.js 22 or newer (`nvm install 22 && nvm use 22`) |
| Port 5273 already in use | Stop the other process, or start with `LU_DEV_PORT=5274 npm run dev` |
| Rust build fails: `rustc ... is not supported` | Update Rust: `rustup update stable` (1.95 or newer) |
| Rust build fails: sidecar / `externalBin` not found | Run `scripts/build-llama.sh`, or copy the engine from a release build ([section 5](#5-manual-setup)) |
| Linux build fails on `webkit2gtk` or `javascriptcoregtk` | Install the Linux packages in [section 2](#tools) |
| The built-in engine does not start | The sidecar is missing or is an empty placeholder; rebuild it with `scripts/build-llama.sh` and run `scripts/build-llama.sh --check` |
| No models listed | Start Ollama or LM Studio, or install the built-in engine from the wizard, then download a model in the model manager |
| ComfyUI not found | Set `COMFYUI_PATH` in `.env`, or install ComfyUI from the app |
| A node pack fails to import | Reinstall its requirements with ComfyUI's Python and restart ComfyUI |
| Out of memory on GPU | Pick a smaller quant in the model manager, or close other GPU apps |
| `setup.ps1` cannot run (execution policy) | `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` |
| Windows SmartScreen warns about a self-built installer | Self-built installers are unsigned; see [SECURITY.md](SECURITY.md) |
| Voice or computer control missing | Both are desktop features; Voice is hidden when the Cloud switch is on |

More detail: [README.md](README.md), [CONTRIBUTING.md](CONTRIBUTING.md), [VOICE.md](VOICE.md), [COMPUTER-CONTROL.md](COMPUTER-CONTROL.md).
