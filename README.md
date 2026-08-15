# ⚡ CodeRun — Online Compiler IDE

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![React](https://img.shields.io/badge/React-19.x-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?logo=vite)
![Monaco](https://img.shields.io/badge/Monaco_Editor-4.x-0078D4)
![Judge0](https://img.shields.io/badge/Execution-Judge0_CE-orange)
![Deployment](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel)

A **professional, fullscreen browser-based IDE** for writing, compiling, and running code in 8 programming languages — instantly, with no local setup required.

🌍 **Live Demo:** [https://online-compiler-fawn.vercel.app/](https://online-compiler-fawn.vercel.app/)

---

## ✨ Features

- 🎨 **Animated LineSidebar** — Proximity-aware language selector with smooth hover animations
- 🖊️ **Advanced Monaco Editor** — Auto-close brackets `{}`, auto-complete, error squiggles, bracket pair colorization, JetBrains Mono font
- 📊 **Performance Metrics** — Runtime (ms), Memory (KB), Exit Code, Status after every execution
- 🗂️ **Tabbed Output Panel** — Separate tabs for Output, Errors, and Metrics
- ⌨️ **Stdin Support** — Provide standard input for interactive programs
- 💜 **Glassmorphism Dark UI** — Purple-accented, fullscreen, responsive design
- ⚡ **Keyboard Shortcut** — `Ctrl+Enter` to run code
- 🌙 **Light/Dark Theme Toggle**
- 📋 **Status Bar** — VS Code-style with cursor position, encoding, language
- 🛑 **Stop Execution** — Cancel long-running or infinite-loop programs
- 📋 **Copy Output** — One-click copy to clipboard

---

## 🌐 Supported Languages

| Language | Extension | Runtime |
|---|---|---|
| 🐍 Python | `.py` | CPython 3 |
| 🔵 C | `.c` | GCC |
| ⚙️ C++ | `.cpp` | G++ |
| ☕ Java | `.java` | OpenJDK |
| 🟨 JavaScript | `.js` | Node.js |
| 🔷 TypeScript | `.ts` | TypeScript |
| 🦀 Rust | `.rs` | rustc |
| 🐹 Go | `.go` | Go |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | [React 19](https://react.dev/) |
| **Build Tool** | [Vite 7](https://vitejs.dev/) |
| **Code Editor** | [@monaco-editor/react](https://github.com/suren-atoyan/monaco-react) |
| **Language Sidebar** | LineSidebar (react-bits, custom integrated) |
| **Execution API** | [Judge0 CE](https://judge0.com/) |
| **HTTP Client** | [Axios](https://axios-http.com/) |
| **Hosting** | [Vercel](https://vercel.com/) |

---

## 💻 Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org/) v18+ and `npm`

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Adhi1029/online-compiler.git
cd online-compiler

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder, ready to deploy anywhere.

---

## 🚀 Deployment (Vercel)

This project is pre-configured for Vercel via `vercel.json`:

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import `Adhi1029/online-compiler` from GitHub
3. Vercel auto-detects Vite — just click **Deploy**

---

## 📁 Project Structure

```
src/
├── components/
│   ├── LineSidebar.jsx   # Animated language selector sidebar
│   ├── LineSidebar.css   # LineSidebar styles
│   ├── EditorPanel.jsx   # Monaco editor with advanced config
│   ├── OutputPanel.jsx   # Tabbed output / errors / metrics
│   ├── Topbar.jsx        # Header with run button & theme toggle
│   └── StatusBar.jsx     # VS Code-style bottom status bar
├── App.jsx               # Main app — state, execution logic
├── index.css             # Global design system (CSS variables)
└── main.jsx              # Entry point
vercel.json               # Vercel deployment config
```

---

## 🔒 Security Note

Code execution is sandboxed by **Judge0 CE**, a battle-tested open-source online judge. All code runs in isolated containers with CPU time limits, memory caps, and network restrictions.

---

## 📄 License

MIT © [Adhi1029](https://github.com/Adhi1029)
