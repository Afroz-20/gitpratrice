# Git practice guide (beginner)

Work through these exercises in order. Each one changes the app, so you can **see** what Git is doing.

Type the commands in the VS Code terminal (**Terminal → New Terminal**). Most exercises also show the VS Code way of doing the same thing, using the **Source Control** panel (the branch icon on the left, or `Ctrl + Shift + G`).

> Keep `npm run dev` running in a **second** terminal (click **+** in the terminal panel) so you can watch the app change as you switch branches.

---

## Exercise 0 – Set up Git (once per computer)

Tell Git who you are. This name and email are attached to every commit you make.

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
```

Check it:
```bash
git config --list
```

> If you'll use GitHub, use the same email as your GitHub account.

---

## Exercise 1 – Your first repository and commit

**Goal:** turn this folder into a Git repository and save a first snapshot.

```bash
git init
git status
```
`git status` lists the files in red as **untracked**: Git sees them but isn't saving them yet. `node_modules` isn't listed, because `.gitignore` tells Git to skip it.

Stage everything, then commit:
```bash
git add .
git status
git commit -m "Initial commit: task list app"
git log --oneline
```

**What happened**
- `git add` moves changes to the **staging area**, the list of things going into the next commit.
- `git commit` saves a permanent **snapshot** with a message.
- `git log` shows the history.

**VS Code way:** open **Source Control**, click **Initialize Repository**, type a message in the box, then click **✓ Commit**.

---

## Exercise 2 – Change, compare, commit

**Goal:** see exactly what changed before you commit it.

1. Open `src/App.jsx` and change the title:
   ```jsx
   <Header title="My Task List" ...
   ```
   to
   ```jsx
   <Header title="Things To Do" ...
   ```
2. Save. The app updates in the browser.
3. See what changed:
   ```bash
   git status
   git diff
   ```
   Red lines (`-`) were removed and green lines (`+`) were added.
4. Commit it:
   ```bash
   git add src/App.jsx
   git commit -m "Change app title"
   ```

**VS Code way:** in Source Control, click the file to see a side-by-side diff. Click **+** next to the file to stage it, then commit.

---

## Exercise 3 – Undo a change you haven't committed

**Goal:** throw away a mistake.

1. Open `src/index.css`, change `--primary: #4f46e5;` to `--primary: red;` and save. Everything turns red.
2. Undo it:
   ```bash
   git restore src/index.css
   ```
   The colour comes back.

**VS Code way:** in Source Control, hover over the file and click the **↶ Discard Changes** arrow.

> `git restore` throws your edits away for good. Only use it when you're sure.

---

## Exercise 4 – Branches

**Goal:** build a feature on its own branch without touching `main`.

1. Create a branch and switch to it:
   ```bash
   git switch -c feature/footer
   git branch
   ```
   The `*` shows which branch you're on.

2. Create a new file `src/components/Footer.jsx`:
   ```jsx
   function Footer() {
     return <footer className="footer">Made while learning Git 🌱</footer>;
   }

   export default Footer;
   ```

3. In `src/App.jsx`, import it at the top with the other imports:
   ```jsx
   import Footer from './components/Footer.jsx';
   ```
   and add it just before the closing `</div>`:
   ```jsx
         <TaskList tasks={visibleTasks} onToggle={toggleTask} onDelete={deleteTask} />
         <Footer />
       </div>
   ```

4. Add some style at the bottom of `src/App.css`:
   ```css
   .footer {
     margin-top: 20px;
     text-align: center;
     font-size: 13px;
     color: var(--muted);
   }
   ```

5. Commit:
   ```bash
   git add .
   git commit -m "Add footer"
   ```

6. Now watch the magic. Switch back to `main`:
   ```bash
   git switch main
   ```
   The footer **disappears** from the app, and `Footer.jsx` vanishes from VS Code. Switch back with `git switch feature/footer` and it returns.

**VS Code way:** click the branch name at the **bottom-left** of VS Code to create or switch branches.

---

## Exercise 5 – Merge a branch

**Goal:** bring the footer into `main`.

```bash
git switch main
git merge feature/footer
git log --oneline --graph --all
```

The footer is now on `main`. Delete the finished branch:
```bash
git branch -d feature/footer
```

**See it as a picture:** press `Ctrl + Shift + P`, type **Git Graph**, and choose **View Git Graph**.

---

## Exercise 6 – Fix a merge conflict

**Goal:** handle the situation where two branches change the **same line**.

1. Make a branch and change the title:
   ```bash
   git switch -c title-a
   ```
   In `src/App.jsx`, set `title="Today's Tasks"`, save, then:
   ```bash
   git commit -am "Title: Today's Tasks"
   ```

2. Go back to `main` and change the **same line** differently:
   ```bash
   git switch main
   ```
   Set `title="My To-Do List"`, save, then:
   ```bash
   git commit -am "Title: My To-Do List"
   ```

3. Merge:
   ```bash
   git merge title-a
   ```
   Git says **CONFLICT**. It can't decide which title to keep, so it asks you.

4. Open `src/App.jsx`. You'll see:
   ```
   <<<<<<< HEAD
         <Header title="My To-Do List" ...
   =======
         <Header title="Today's Tasks" ...
   >>>>>>> title-a
   ```
   VS Code shows buttons above it: **Accept Current Change**, **Accept Incoming Change** and **Accept Both Changes**. Click one, or edit by hand so only one `<Header ... />` line is left and all the `<<<<<<<`, `=======` and `>>>>>>>` lines are gone.

5. Save, then finish the merge:
   ```bash
   git add src/App.jsx
   git commit -m "Merge title-a, keep one title"
   git branch -d title-a
   ```

> Changed your mind halfway through? `git merge --abort` puts everything back to how it was before the merge.

---

## Exercise 7 – Put it on GitHub

**Goal:** back up your project online.

1. Sign up at https://github.com, click **+ → New repository**, and name it `react-git-practice`.
   **Don't** tick "Add a README", because your project already has one.
2. Copy the commands GitHub shows under **"…or push an existing repository"**. They look like this:
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/react-git-practice.git
   git branch -M main
   git push -u origin main
   ```
3. The first time, a window asks you to sign in to GitHub. Sign in there.
4. Refresh the GitHub page and your code is there. Notice there's no `node_modules` folder, thanks to `.gitignore`.

From now on, after committing:
```bash
git push
```

**VS Code way:** click **Publish Branch** or **Sync Changes** in Source Control.

---

## Exercise 8 – Pull request workflow (how teams work)

**Goal:** practise the branch → push → review → merge cycle.

1. Make a branch:
   ```bash
   git switch -c feature/task-counter-colour
   ```
2. In `src/App.css`, change `.subtitle` to use `color: var(--primary);`, then save and commit:
   ```bash
   git commit -am "Make subtitle use the primary colour"
   ```
3. Push the branch:
   ```bash
   git push -u origin feature/task-counter-colour
   ```
4. On GitHub, click **Compare & pull request**, add a description, then click **Create pull request**.
5. Look at the **Files changed** tab, then click **Merge pull request** → **Confirm merge**.
6. Back in VS Code, update your `main`:
   ```bash
   git switch main
   git pull
   git branch -d feature/task-counter-colour
   ```

---

## Exercise 9 – Clone it somewhere else

**Goal:** see how someone else would get your project.

```bash
cd ..
git clone https://github.com/YOUR-USERNAME/react-git-practice.git practice-copy
cd practice-copy
npm install
npm run dev
```

You need `npm install` because `node_modules` was never uploaded.

Make a change in the copy, commit it and push it. Then go back to the original folder and run `git pull` to receive it.

---

## Exercise 10 – Handy "oops" fixes

| Situation | Command |
|---|---|
| Typo in your **last** commit message (not pushed yet) | `git commit --amend -m "Better message"` |
| Forgot a file in the last commit (not pushed yet) | `git add file` then `git commit --amend --no-edit` |
| Unstage a file (keep the edits) | `git restore --staged file` |
| Undo a commit that's **already pushed** (makes a new "undo" commit) | `git revert <commit-id>` |
| Undo the last commit but keep the changes (not pushed) | `git reset --soft HEAD~1` |
| Put unfinished work aside to switch branch | `git stash`, then later `git stash pop` |
| See what a commit changed | `git show <commit-id>` |

Get a `<commit-id>` from `git log --oneline` (the short code, e.g. `a1b2c3d`).

> Don't use `--amend` or `reset` on commits you've already pushed. Use `revert` instead.

---

## More features to practise with

Do each one on its **own branch**, then merge it or open a pull request:

1. **Task count on filters:** show `Active (2)` and `Done (1)` on the buttons (`FilterBar.jsx`).
2. **Dark mode button:** toggle a `dark` class on the page and add dark colours (`index.css`).
3. **Edit a task:** double-click a task to change its text (`TaskItem.jsx`).
4. **Priority:** add a High / Normal choice when adding a task (`TaskForm.jsx`).
5. **"Delete all" button** with a confirm message.

---

## Cheat sheet

| Command | What it does |
|---|---|
| `git status` | What's changed? |
| `git add .` / `git add file` | Stage changes |
| `git commit -m "msg"` | Save a snapshot |
| `git log --oneline --graph` | History |
| `git diff` | Show unstaged changes |
| `git switch -c name` | Create and switch to a branch |
| `git switch name` | Switch branch |
| `git branch` | List branches |
| `git merge name` | Merge a branch into the current one |
| `git push` / `git pull` | Send to / get from GitHub |
| `git restore file` | Discard edits to a file |

### Good commit messages
- Start with a verb: **Add**, **Fix**, **Change**, **Remove**
- Keep it short and specific: `Add footer`, not `stuff` or `update`
- One idea per commit
