# Personal Guestbook Website

A small static guestbook built with plain HTML, CSS and JavaScript. Visitors can leave a
message, edit it, and delete it again. Everything is stored in the browser, so the site can
be hosted on GitHub Pages without a server or a database.

- Repository: `https://github.com/hjh483835-coder/my-guestbook`
- Live site: `https://hjh483835-coder.github.io/my-guestbook/`

## Features

- **Navigation buttons** — `Menu` opens a dropdown panel with anchors to each section, `Home`
  scrolls smoothly back to the top of the page.
- **Create** — the form requires both a name and a message; the character counter updates live.
- **Read** — posts are listed newest first with an avatar, the author, a timestamp and the text.
- **Update** — `Edit` opens a modal pre-filled with the current message; saving writes straight
  back to the list.
- **Delete** — `Delete` always asks for confirmation first, so a post is never removed by accident.
- **Persistence** — posts are serialised to `localStorage` under `guestbookPosts.v1`, so they
  survive a page reload.

## Project structure

```
guestbook-project/
├── index.html               # page structure: header, form, post list, two modals
├── style.css                # design tokens, layout, cards, modals
├── script.js                # state, rendering, CRUD, localStorage, menu logic
├── config.example.json      # template only — the real config.json stays local
├── .gitignore               # keeps config.json and local helpers out of the repo
├── screenshots/
│   ├── 1-home.png
│   ├── 2-menu.png
│   └── 3-crud.png
└── README.md
```

## How the code works

`script.js` keeps a single `posts` array as the source of truth.

1. `loadPosts()` reads and parses the array from `localStorage` on start-up, falling back to an
   empty list if the stored data is missing or broken.
2. `renderPosts()` rebuilds the whole list from that array. It creates the DOM nodes with
   `createElement` / `textContent`, so user input is never injected as HTML.
3. Every mutation follows the same three steps: change the array → `persist()` → `renderPosts()`,
   which keeps the screen and the stored data in sync.
4. Editing uses a modal instead of `prompt()`, and deletion goes through a confirmation modal,
   which is easier to use than the browser's native dialogs.
5. The menu is a plain `hidden` toggle with a document-level click handler, so it closes when
   the user clicks somewhere else.

`style.css` uses CSS custom properties for the colour palette and a fluid
`clamp()` heading size, so the layout holds up from a laptop screen down to a phone.

## Run it locally

```bash
# option 1: any static server
python3 -m http.server 8000
# then open http://127.0.0.1:8000/

# option 2: VS Code "Live Server" extension
# right-click index.html → Open with Live Server
```

## Deploy to GitHub Pages

```bash
git init
git add .
git commit -m "Personal guestbook"
git branch -M main
git remote add origin https://github.com/hjh483835-coder/my-guestbook.git
git push -u origin main
```

Then open **Settings → Pages**, choose `Deploy from a branch`, branch `main`, folder `/ (root)`,
and save. The site appears at `https://hjh483835-coder.github.io/my-guestbook/` after a minute.

## Screenshots

**1. Home page**

![Home page](screenshots/1-home.png)

**2. Menu button open**

![Menu panel](screenshots/2-menu.png)

**3. Create / edit / delete**

![CRUD](screenshots/3-crud.png)

## Notes

The real `config.json` and any API keys live only on the local machine. The repository ships
`config.example.json` as a template, and `.gitignore` blocks the real file from ever being
committed.

> （注：部分内容由豆包 AI 生成）
