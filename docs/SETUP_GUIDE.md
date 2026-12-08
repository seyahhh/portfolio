# Setup Guide (Windows)

One-time setup for working on this portfolio with GitHub and VS Code.
After setup, every day is just the "Daily routine" section at the bottom.

## 1. Install Visual Studio Code

1. Go to **code.visualstudio.com** → **Download for Windows**.
2. Run the installer: accept the agreement → keep the default folders → on **Select Additional Tasks** tick
   **Add "Open with Code" action** (both boxes), **Add to PATH**, and optionally **Create a desktop icon** → **Install** → **Finish**.
3. Optional: in VS Code open **Extensions** (four squares icon) and install **Tailwind CSS IntelliSense**.

## 2. Install Git

1. Go to **git-scm.com** → **Download for Windows** → **64-bit Git for Windows Setup**.
2. Run the installer and keep the defaults (**Next**) on every screen except:
   - **Choosing the default editor:** choose **Use Visual Studio Code as Git's default editor**.
   - **Adjusting the name of the initial branch:** choose **Override…** and make sure it says **main**.
3. **Install** → untick **View Release Notes** → **Finish**.
4. Close and reopen VS Code, then **Terminal → New Terminal** and run `git --version`.
5. Tell Git who you are (one line at a time):

```
git config --global user.name "Freesia Mae Masakayan"
git config --global user.email "masakayan.freesia30@gmail.com"
git config --global init.defaultBranch main
```

Check with `git config --global --list`.

## 3. Install Node.js

1. Go to **nodejs.org** → download the **LTS** version (Windows Installer `.msi`, x64).
2. Run it: **Next** → accept → keep defaults → leave **Tools for Native Modules** unticked → **Install** → **Finish**.
3. Close and reopen VS Code, then run `node -v` and `npm -v`. Both should print a version.

## 4. Create the repository on GitHub

1. Sign in at **github.com** as **seyahhh** → **+** → **New repository**.
2. Name: `portfolio` · **Public** · leave README, .gitignore and license **off** → **Create repository**.

## 5. Clone it into VS Code

1. In VS Code press **Ctrl+Shift+P** → **Git: Clone** → **Clone from GitHub**.
2. Sign in, pick **seyahhh/portfolio**, choose a folder (for example `Documents\GitHub`) → **Open**.

## 6. Run the site on your computer

```
npm install
npm run dev
```

Open **http://localhost:3000**. Stop with **Ctrl+C** (answer **Y** if asked).

## Daily routine

1. Extract the day's zip into the `portfolio` folder and choose **Replace the files in the destination**.
2. Run the commits listed for that day, in order (each one only adds its own files).
3. Run `git push`.
4. If you edited anything on github.com, run `git pull` before extracting the next zip.

## Troubleshooting

| Problem | Fix |
|---|---|
| `git` / `node` "is not recognized" | Close all VS Code windows and reopen; if needed restart the computer |
| `npm` "running scripts is disabled" | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, answer **Y** |
| `fatal: not a git repository` | **File → Open Folder…** and open the cloned `portfolio` folder |
| `src refspec main does not match any` | Commit first; if the branch is `master`, run `git branch -M main` |
| Push asks for a password | Use the browser sign-in pop-up instead |
| Files landed in `portfolio\portfolio` | Move everything up one level, next to the hidden `.git` folder |
