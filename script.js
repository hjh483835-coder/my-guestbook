/* =========================================================
   Personal Guestbook
   Data is persisted in the browser with localStorage.
   ========================================================= */

const STORAGE_KEY = "guestbookPosts.v1";

const nameInput = document.getElementById("nameInput");
const msgInput = document.getElementById("msgInput");
const counter = document.getElementById("counter");
const saveBtn = document.getElementById("saveBtn");
const postsContainer = document.getElementById("postsContainer");
const postCount = document.getElementById("postCount");
const emptyState = document.getElementById("emptyState");

const menuBtn = document.getElementById("menuBtn");
const menuPanel = document.getElementById("menuPanel");
const homeBtn = document.getElementById("homeBtn");

const editOverlay = document.getElementById("editOverlay");
const editInput = document.getElementById("editInput");
const editSave = document.getElementById("editSave");
const editCancel = document.getElementById("editCancel");

const confirmOverlay = document.getElementById("confirmOverlay");
const confirmDelete = document.getElementById("confirmDelete");
const confirmCancel = document.getElementById("confirmCancel");

let posts = loadPosts();
let editingId = null;
let pendingDeleteId = null;

/* ---------------- storage ---------------- */

function loadPosts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn("Unable to read saved posts:", err);
    return [];
  }
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

/* ---------------- rendering ---------------- */

function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit"
  });
}

function initials(name) {
  return name.trim().slice(0, 2) || "?";
}

function renderPosts() {
  postsContainer.innerHTML = "";

  posts.forEach((post) => {
    const item = document.createElement("article");
    item.className = "post";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = initials(post.name);

    const body = document.createElement("div");
    body.className = "post-body";

    const top = document.createElement("div");
    top.className = "post-top";

    const nameEl = document.createElement("span");
    nameEl.className = "post-name";
    nameEl.textContent = post.name;

    const timeEl = document.createElement("span");
    timeEl.className = "post-time";
    timeEl.textContent = formatTime(post.createdAt);

    const textEl = document.createElement("p");
    textEl.className = "post-text";
    textEl.textContent = post.text;

    top.append(nameEl, timeEl);
    body.append(top, textEl);

    const actions = document.createElement("div");
    actions.className = "post-actions";

    const editBtn = document.createElement("button");
    editBtn.className = "icon-btn";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => openEdit(post.id));

    const delBtn = document.createElement("button");
    delBtn.className = "icon-btn del";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => openConfirm(post.id));

    actions.append(editBtn, delBtn);
    item.append(avatar, body, actions);

    postsContainer.appendChild(item);
  });

  postCount.textContent = posts.length + (posts.length === 1 ? " post" : " posts");
  emptyState.hidden = posts.length > 0;
}

/* ---------------- create ---------------- */

saveBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const text = msgInput.value.trim();

  if (!name || !text) {
    alert("Please fill in both your name and a message.");
    return;
  }

  posts.unshift({
    id: "p" + Date.now(),
    name,
    text,
    createdAt: new Date().toISOString()
  });

  persist();
  renderPosts();

  nameInput.value = "";
  msgInput.value = "";
  counter.textContent = "0 / 240";
  nameInput.focus();
});

msgInput.addEventListener("input", () => {
  counter.textContent = msgInput.value.length + " / 240";
});

/* ---------------- edit ---------------- */

function openEdit(id) {
  const post = posts.find((p) => p.id === id);
  if (!post) return;
  editingId = id;
  editInput.value = post.text;
  editOverlay.hidden = false;
  editInput.focus();
}

function closeEdit() {
  editingId = null;
  editOverlay.hidden = true;
}

editSave.addEventListener("click", () => {
  const text = editInput.value.trim();
  if (!text) {
    alert("A message cannot be empty.");
    return;
  }
  const post = posts.find((p) => p.id === editingId);
  if (post) {
    post.text = text;
    post.editedAt = new Date().toISOString();
    persist();
    renderPosts();
  }
  closeEdit();
});

editCancel.addEventListener("click", closeEdit);

/* ---------------- delete ---------------- */

function openConfirm(id) {
  pendingDeleteId = id;
  confirmOverlay.hidden = false;
}

function closeConfirm() {
  pendingDeleteId = null;
  confirmOverlay.hidden = true;
}

confirmDelete.addEventListener("click", () => {
  posts = posts.filter((p) => p.id !== pendingDeleteId);
  persist();
  renderPosts();
  closeConfirm();
});

confirmCancel.addEventListener("click", closeConfirm);

/* ---------------- navigation ---------------- */

menuBtn.addEventListener("click", () => {
  const open = !menuPanel.hidden;
  menuPanel.hidden = open;
  menuBtn.setAttribute("aria-expanded", String(!open));
});

menuPanel.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    menuPanel.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("click", (e) => {
  if (!menuPanel.hidden && !menuPanel.contains(e.target) && e.target !== menuBtn) {
    menuPanel.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

homeBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!editOverlay.hidden) closeEdit();
    if (!confirmOverlay.hidden) closeConfirm();
  }
});

/* ---------------- init ---------------- */

renderPosts();

/* Seeded demo data on a first visit, so the page is never empty. */
if (posts.length === 0) {
  posts = [
    {
      id: "p-seed-1",
      name: "Minji",
      text: "I really like the calm layout of this page. Bookmarked!",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString()
    },
    {
      id: "p-seed-2",
      name: "Daniel",
      text: "Came here from the assignment showcase — good luck with the submission!",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 27).toISOString()
    }
  ];
  persist();
  renderPosts();
}
