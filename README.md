# ✦ Prompt Portal

> A modern, dark-themed learning platform for mastering prompt engineering with AI models like ChatGPT, Claude, and Gemini.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/prompt-portal.git

# Navigate into the project
cd prompt-portal

# Install dependencies
npm install
```

### Running the Development Server

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

---

## 📖 About the Project

**Prompt Portal** is a free, open-source educational platform designed to teach developers, students, and AI enthusiasts how to write better prompts for large language models (LLMs).

Whether you're just getting started or looking to master advanced techniques, Prompt Portal walks you through everything — from foundational concepts to real-world examples.

### What You'll Learn

- **Zero-Shot Prompting** — Get results without providing examples
- **Few-Shot Prompting** — Guide the model with sample inputs and outputs
- **Chain of Thought** — Make AI reason step-by-step through complex problems
- **Role Prompting** — Assign personas to shape tone and depth
- **Step-by-Step Prompting** — Break complex tasks into structured steps
- **Structured Output** — Request JSON, tables, or any specific format

---

## 🗂 Project Structure

```
prompt-portal/
├── public/
│   └── assets/
├── src/
│   ├── assets/
│   │   └── ai3.mp4             # Hero background video
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky frosted-glass navigation
│   │   ├── Hero.jsx            # Full-viewport hero with typewriter
│   │   ├── QuickStart.jsx      # 3-step getting started guide
│   │   ├── LearnCards.jsx      # What you'll learn section
│   │   ├── Topics.jsx          # 4-topic explore grid
│   │   ├── CTA.jsx             # Call-to-action banner
│   │   └── Footer.jsx          # Site footer with links
│   ├── pages/
│   │   ├── Home.jsx            # Landing page
│   │   ├── Techniques.jsx      # All 6 prompting techniques
│   │   └── BestPractices.jsx   # Do's, don'ts & optimization tips
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## 🛠 Tech Stack

| Tool | Purpose |
|---|---|
| [React](https://react.dev/) | UI framework |
| [Vite](https://vitejs.dev/) | Build tool & dev server |
| [React Router](https://reactrouter.com/) | Client-side routing |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [Lucide React](https://lucide.dev/) | Icon library |
| [react-simple-typewriter](https://www.npmjs.com/package/react-simple-typewriter) | Typewriter animation in Hero |

---

## 🎨 Design System

The UI follows a consistent dark editorial aesthetic across all pages:

- **Background:** `#080C14` — deep midnight base
- **Accent 1:** `#FF6B35` — coral orange (primary actions)
- **Accent 2:** `#F5C542` — electric amber (labels, highlights)
- **Accent 3:** `#7EE8A2` — mint green (success, tips)
- **Accent 4:** `#C084FC` — soft lilac (advanced topics)
- **Typography:** Syne (headings) + DM Sans (body) + DM Mono (code/labels)

---

## 📄 Pages

| Route | Page | Description |
|---|---|---|
| `/` | Home | Landing page with hero, features, and CTA |
| `/techniques` | Techniques | 6 core prompt engineering techniques |
| `/best-practices` | Best Practices | Guidelines, pitfalls, and optimization tips |

---

## 📦 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Lint the codebase |

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the repo
2. Create your branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a pull request

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">
  <p>Built with ✦ by the Prompt Portal team</p>
  <p>Free forever · No signup needed · Open source</p>
</div>