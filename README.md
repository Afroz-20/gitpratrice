# My Task List – React + Git practice project

A small React to-do app made for **practising Git**. The code is short and split into clear files, so every Git exercise changes something you can see in the browser.

👉 **Start with [GIT-PRACTICE.md](GIT-PRACTICE.md)** for step-by-step Git exercises.

## What the app does

- Add a task
- Tick a task as done
- Delete a task
- Filter: All / Active / Done
- Clear all done tasks
- Tasks are saved in the browser, so they survive a refresh

## What you need

| Tool | Download | Check it works |
|---|---|---|
| **Node.js** (LTS) | https://nodejs.org | `node -v` |
| **Git** | https://git-scm.com/downloads | `git --version` |
| **VS Code** | https://code.visualstudio.com | — |

## Run it in VS Code

1. Unzip the project somewhere easy, such as `Documents/react-git-practice`.
2. Open VS Code → **File → Open Folder…** → choose the `react-git-practice` folder.
3. VS Code asks: *"Do you want to install the recommended extensions?"* Click **Install**. These help with Git and code formatting (listed below).
4. Open the terminal: **Terminal → New Terminal** (or press `` Ctrl + ` ``).
5. Install the packages (first time only):
   ```bash
   npm install
   ```
6. Start the app:
   ```bash
   npm run dev
   ```
   Your browser opens at **http://localhost:5173**. Edit any file in `src/`, save, and the page updates straight away.
7. To stop the app, click in the terminal and press **Ctrl + C**.

## VS Code setup included

The `.vscode` folder sets up VS Code for you.

**Recommended extensions** (`.vscode/extensions.json`)

| Extension | What it does |
|---|---|
| ESLint | Underlines mistakes in your code |
| Prettier | Tidies your code each time you save |
| GitLens | Shows who changed each line, and when |
| Git Graph | Draws your branches and commits as a picture |
| EditorConfig | Keeps spacing the same on every computer |

**Settings** (`.vscode/settings.json`)
- Code is formatted automatically when you save
- ESLint fixes simple problems on save
- Git checks for remote changes in the background

**Debugging** (`.vscode/launch.json`)
1. Start the app with `npm run dev`.
2. Click a line number in any `src` file to add a red breakpoint dot.
3. Open **Run and Debug** (`Ctrl + Shift + D`), choose **Debug React app in Chrome** (or Edge), and press **F5**.
4. Use the app. VS Code pauses on your breakpoint so you can inspect values.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Downloads the packages into `node_modules` |
| `npm run dev` | Starts the app with live reload |
| `npm run build` | Makes an optimised version in `dist/` |
| `npm run preview` | Serves the `dist/` build to check it |
| `npm run lint` | Checks the code for problems |

## Project structure

```
react-git-practice/
├── .vscode/                 # VS Code settings, extensions and debugger
├── public/
│   └── favicon.svg          # Tab icon
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Title and "2 of 3 tasks left"
│   │   ├── TaskForm.jsx     # Input box and Add button
│   │   ├── FilterBar.jsx    # All / Active / Done buttons
│   │   ├── TaskList.jsx     # The list of tasks
│   │   └── TaskItem.jsx     # One task: checkbox, text, delete
│   ├── App.jsx              # Holds the tasks and connects everything
│   ├── App.css              # App styles
│   ├── index.css            # Page-wide styles and colours
│   └── main.jsx             # Starts React
├── .gitignore               # Files Git should NOT track
├── .gitattributes           # Line-ending rules for Git
├── .editorconfig            # Spacing rules
├── .prettierrc              # Formatting rules
├── eslint.config.js         # Code-checking rules
├── index.html
├── package.json
├── vite.config.js
├── GIT-PRACTICE.md          # Git exercises
└── README.md
```

## About `.gitignore`

`node_modules/` and `dist/` are **not** saved in Git. They are big and can always be re-created with `npm install` and `npm run build`. After you clone this project from GitHub, run `npm install` first.
