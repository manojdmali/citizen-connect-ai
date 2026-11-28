<div align="center">

# 🏛️ Citizen Connect AI — Conversational & Voice-Enabled Citizen Engagement Platform

A responsive, AI-ready web application designed to streamline citizen interaction, voice-enabled workflows, and accessible public service discovery with resilient browser media handling.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TanStack Start](https://img.shields.io/badge/TanStack_Start-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-000000?style=for-the-badge&logo=bun&logoColor=white)

</div>

---

## ✨ Key Features

- **Voice & Microphone Permission Fallback:** Handles microphone access gracefully with fallback flows so users can continue interacting smoothly when browser audio permissions are denied or unavailable.
- **Full-Stack Type-Safe Architecture:** Built on **TanStack Start** and **TypeScript** for fast server-side rendering, type-safe routes, and maintainable client/server state.
- **Responsive & Modular UI:** Styled with **Tailwind CSS** and structured around reusable components (`src/`, `components.json`) and agent guidelines (`AGENTS.md`).

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | TanStack Start + React + TypeScript |
| **Runtime & Lockfile** | Bun (`bunfig.toml`, `bun.lock`) |
| **Build Tool** | Vite (`vite.config.ts`) |
| **Styling & Formatting** | Tailwind CSS + Prettier (`.prettierrc`) |
| **Code Quality** | ESLint (`eslint.config.js`) + TypeScript strict mode |

---

## 📁 Project Structure

```text
citizen-connect-ai/
├── .lovable/            # Template configuration metadata
├── public/              # Static assets and public files
├── src/                 # Routes, UI components, voice/mic handling, and app logic
├── AGENTS.md            # AI coding agent instructions and project context
├── bunfig.toml          # Bun runtime configuration
├── bun.lock             # Locked dependency tree
├── components.json      # UI component configuration
├── eslint.config.js     # ESLint rules
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript compiler configuration
└── vite.config.ts       # Vite bundler configuration
```

---

## 🚀 Quick Start (Local Setup)

1. **Clone the repository**
   ```bash
   git clone [https://github.com/manojdmali/citizen-connect-ai.git](https://github.com/manojdmali/citizen-connect-ai.git)
   cd citizen-connect-ai
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Start the development server**
   ```bash
   bun run dev
   ```
   Open the local URL displayed in your terminal to test the application and microphone fallback behavior.

4. **Build for production**
   ```bash
   bun run build
   ```

---

## 👨‍💻 Author & Maintainer

**Manoj Devram Mali** — Technical Team Lead & Solutions Architect  
- GitHub: [@manojdmali](https://github.com/manojdmali)
- LinkedIn: [Connect on LinkedIn](https://www.linkedin.com/in/manoj-mali-87bb3532/)
