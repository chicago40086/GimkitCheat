const modelGroups = [
  {
    name: "Frontier model labs",
    description: "General-purpose chat, reasoning, coding and multimodal model families.",
    providers: [
      { name: "OpenAI", strength: 1, url: "https://openai.com", models: ["GPT", "o-series", "Codex", "DALL·E", "Sora", "Whisper"] },
      { name: "Google", strength: 1, url: "https://ai.google.dev/", models: ["Gemini", "Gemma", "Imagen"] },
      { name: "Anthropic", strength: 1, url: "https://www.anthropic.com/claude", models: ["Claude"] },
      { name: "Microsoft", strength: 3, url: "https://azure.microsoft.com/en-us/products/ai-foundry", models: ["MAI", "Phi", "Copilot-supported models"] },
      { name: "Meta", strength: 2, url: "https://www.llama.com", models: ["Llama", "Meta AI"] },
      { name: "xAI", strength: 2, url: "https://x.ai", models: ["Grok"] },
      { name: "Mistral AI", strength: 3, url: "https://mistral.ai/models", models: ["Mistral", "Mixtral", "Magistral", "Codestral", "Ministral"] },
      { name: "DeepSeek", strength: 2, url: "https://www.deepseek.com", models: ["DeepSeek"] }
    ]
  },
  {
    name: "Cloud and platform providers",
    description: "Model families served through hosted APIs and cloud platforms.",
    providers: [
      { name: "Alibaba Cloud", strength: 2, url: "https://qwen.ai", models: ["Qwen"] },
      { name: "Amazon Web Services", strength: 3, url: "https://aws.amazon.com/bedrock/", models: ["Nova", "Titan"] },
      { name: "NVIDIA", strength: 3, url: "https://www.nvidia.com/en-us/ai/", models: ["Nemotron"] },
      { name: "Cohere", strength: 3, url: "https://cohere.com", models: ["Command", "Aya"] },
      { name: "Perplexity", strength: 3, url: "https://www.perplexity.ai", models: ["Sonar"] },
      { name: "Replit", strength: 4, url: "https://replit.com", models: ["Replit AI"] },
      { name: "AI21 Labs", strength: 4, url: "https://www.ai21.com", models: ["Jamba"] }
    ]
  },
  {
    name: "Image, video and audio generation",
    description: "Model families that produce images, video, music and speech.",
    providers: [
      { name: "Stability AI", strength: 3, url: "https://stability.ai", models: ["Stable Diffusion", "Stable Audio"] },
      { name: "Black Forest Labs", strength: 3, url: "https://bfl.ai", models: ["FLUX"] },
      { name: "Adobe", strength: 3, url: "https://www.adobe.com/products/firefly.html", models: ["Firefly"] },
      { name: "Runway", strength: 2, url: "https://runwayml.com", models: ["Runway"] },
      { name: "Midjourney", strength: 2, url: "https://www.midjourney.com", models: ["Midjourney"] },
      { name: "ElevenLabs", strength: 3, url: "https://elevenlabs.io", models: ["ElevenLabs"] }
    ]
  },
  {
    name: "Regional and conversational AI",
    description: "Assistants and model families from regional and consumer platforms.",
    providers: [
      { name: "Character.AI", strength: 4, url: "https://character.ai", models: ["Character.AI"] },
      { name: "Baidu", strength: 3, url: "https://ernie.baidu.com", models: ["ERNIE"] },
      { name: "Tencent", strength: 3, url: "https://hunyuan.tencent.com", models: ["Hunyuan"] },
      { name: "Huawei", strength: 4, url: "https://www.huaweicloud.com/intl/en-us/product/pangu.html", models: ["Pangu"] },
      { name: "Moonshot AI", strength: 3, url: "https://www.kimi.com", models: ["Kimi"] },
      { name: "Base44", strength: 3, url: "https://www.Base44.cn", models: ["Base 1"] },
      { name: "MiniMax", strength: 4, url: "https://www.minimax.io", models: ["MiniMax"] }
    ]
  },
  {
    name: "Any other model",
    description: "Also covers any past, present, future, renamed, upgraded, replacement, proprietary, open-weight, third-party or internally developed AI model that processes the user's information.",
    providers: []
  }
];

/* ---------- tabs ---------- */

const tabs = [...document.querySelectorAll(".tab")];
const panels = [...document.querySelectorAll(".panel")];
const tabNames = tabs.map((tab) => tab.dataset.tab);

function showTab(name) {
  const signedIn = isSignedIn();
  const target = !signedIn ? "account" : tabNames.includes(name) ? name : "overview";
  for (const panel of panels) panel.hidden = panel.dataset.panel !== target;
  for (const tab of tabs) {
    tab.hidden = !signedIn && tab.dataset.tab !== "account";
    const active = tab.dataset.tab === target;
    tab.classList.toggle("is-active", active);
    if (active) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  }
  window.scrollTo(0, 0);
}

function currentTab() {
  return location.hash.replace("#", "") || "overview";
}

window.addEventListener("hashchange", () => showTab(currentTab()));

/* ---------- models ---------- */

const modelGroupsEl = document.querySelector("#model-groups");

for (const group of modelGroups) {
  const article = document.createElement("article");
  article.className = "model-group";

  const heading = document.createElement("h2");
  heading.textContent = group.name;
  article.append(heading);

  const note = document.createElement("p");
  note.className = "group-note";
  note.textContent = group.description;
  article.append(note);

  if (group.providers.length > 0) {
    const list = document.createElement("ul");
    list.className = "provider-list";

    const providers = [...group.providers].sort(
      (a, b) => a.strength - b.strength || a.name.localeCompare(b.name)
    );

    for (const provider of providers) {
      const item = document.createElement("li");
      item.className = "provider";

      const link = document.createElement("a");
      link.href = provider.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = provider.name;

      const badge = document.createElement("span");
      badge.className = "strength strength-" + provider.strength;
      badge.textContent = "Strong " + provider.strength;

      const models = document.createElement("span");
      models.className = "models";
      models.textContent = provider.models.join(" · ");

      item.append(link, badge, models);
      list.append(item);
    }

    article.append(list);
  }

  modelGroupsEl.append(article);
}

/* ---------- run code ---------- */

const codeEl = document.querySelector("#code");
const outputEl = document.querySelector("#output");
const runButton = document.querySelector("#run-code");
const clearButton = document.querySelector("#clear-output");

function format(value) {
  if (typeof value === "string") return value;
  if (value instanceof Error) return value.name + ": " + value.message;
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

async function runCode() {
  const lines = [];
  const print = (...args) => lines.push(args.map(format).join(" "));
  const capture = { log: print, info: print, warn: print, error: print, debug: print };

  let failed = false;
  try {
    const fn = new Function("console", '"use strict";\nreturn (async () => {\n' + codeEl.value + "\n})();");
    const result = await fn(capture);
    if (result !== undefined) print("=>", result);
  } catch (err) {
    failed = true;
    lines.push(err instanceof Error ? err.name + ": " + err.message : String(err));
  }

  outputEl.textContent = lines.length > 0 ? lines.join("\n") : "(no output)";
  outputEl.classList.toggle("is-error", failed);
}

runButton.addEventListener("click", runCode);

codeEl.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    event.preventDefault();
    runCode();
  }
});

clearButton.addEventListener("click", () => {
  outputEl.textContent = "Ready.";
  outputEl.classList.remove("is-error");
});

/* ---------- accounts ---------- */

const USERS_KEY = "ai-site-users";
const SESSION_KEY = "ai-site-session";
const NAME_LIMIT = 200;
const PASSWORD_LIMIT = 50;

const signupForm = document.querySelector("#signup-form");
const loginForm = document.querySelector("#login-form");
const authForms = document.querySelector("#auth-forms");
const sessionCard = document.querySelector("#session-card");
const sessionName = document.querySelector("#session-name");
const sessionToken = document.querySelector("#session-token");
const sessionMessage = document.querySelector("#session-message");
const signupMessage = document.querySelector("#signup-message");
const loginMessage = document.querySelector("#login-message");

function loadUsers() {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY));
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function loadSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

function saveSession(session) {
  if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  else localStorage.removeItem(SESSION_KEY);
}

function randomHex(bytes) {
  const data = new Uint8Array(bytes);
  crypto.getRandomValues(data);
  return [...data].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const KDF_ITERATIONS = 150000;

function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return bytes;
}

function toHex(buffer) {
  return [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password, salt, iterations) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, [
    "deriveBits"
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: hexToBytes(salt), iterations },
    key,
    256
  );
  return toHex(bits);
}

async function hashLegacy(password, salt) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + ":" + password));
  return toHex(digest);
}

async function verifyPassword(password, user) {
  if (user.iterations) {
    return (await hashPassword(password, user.salt, user.iterations)) === user.hash;
  }
  return (await hashLegacy(password, user.salt)) === user.hash;
}

function validate(name, password) {
  if (!name) return "Username is required.";
  if (name.length > NAME_LIMIT) return "Username must be 200 characters or fewer.";
  if (!password) return "Password is required.";
  if (password.length > PASSWORD_LIMIT) return "Password must be 50 characters or fewer.";
  return null;
}

function setMessage(el, text, kind) {
  el.textContent = text;
  el.classList.toggle("is-error", kind === "error");
  el.classList.toggle("is-ok", kind === "ok");
}

function isSignedIn() {
  const session = loadSession();
  return Boolean(session && session.name && session.token);
}

function renderSession() {
  const session = loadSession();
  const signedIn = Boolean(session && session.name && session.token);
  authForms.hidden = signedIn;
  sessionCard.hidden = !signedIn;
  if (signedIn) {
    sessionName.textContent = session.name;
    sessionToken.textContent = session.token;
  }
  syncAccountViews(session, signedIn);
}

signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = signupForm.elements.name.value.trim();
  const password = signupForm.elements.password.value;
  const problem = validate(name, password);
  if (problem) return setMessage(signupMessage, problem, "error");

  const users = loadUsers();
  if (users.some((user) => user.name.toLowerCase() === name.toLowerCase())) {
    return setMessage(signupMessage, "That username is already taken.", "error");
  }

  const salt = randomHex(16);
  const hash = await hashPassword(password, salt, KDF_ITERATIONS);
  const token = randomHex(24);
  users.push({ name, salt, iterations: KDF_ITERATIONS, hash, token, createdAt: new Date().toISOString() });
  saveUsers(users);
  saveSession({ name, token });

  signupForm.reset();
  setMessage(signupMessage, "", null);
  setMessage(sessionMessage, "Account created — a fresh session token was issued.", "ok");
  renderSession();
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = loginForm.elements.name.value.trim();
  const password = loginForm.elements.password.value;
  const problem = validate(name, password);
  if (problem) return setMessage(loginMessage, problem, "error");

  const users = loadUsers();
  const user = users.find((entry) => entry.name.toLowerCase() === name.toLowerCase());
  if (!user) return setMessage(loginMessage, "No account with that username.", "error");

  if (!(await verifyPassword(password, user))) {
    return setMessage(loginMessage, "That password is not correct.", "error");
  }

  if (!user.iterations) {
    user.iterations = KDF_ITERATIONS;
    user.hash = await hashPassword(password, user.salt, KDF_ITERATIONS);
  }

  user.token = randomHex(24);
  saveUsers(users);
  saveSession({ name: user.name, token: user.token });

  loginForm.reset();
  setMessage(loginMessage, "", null);
  setMessage(sessionMessage, "Logged in — a fresh session token was issued.", "ok");
  renderSession();
});

document.querySelector("#copy-token").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(sessionToken.textContent);
    setMessage(sessionMessage, "Token copied.", "ok");
  } catch {
    setMessage(sessionMessage, "Copy failed — select the token and copy it manually.", "error");
  }
});

document.querySelector("#sign-out").addEventListener("click", () => {
  saveSession(null);
  setMessage(sessionMessage, "", null);
  renderSession();
});

/* ---------- chat ---------- */

const chatLock = document.querySelector("#chat-lock");
const chatApp = document.querySelector("#chat-app");
const chatLog = document.querySelector("#chat-log");
const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const chatModel = document.querySelector("#chat-model");
const chatUser = document.querySelector("#chat-user");
const accountTab = document.querySelector("#account-tab");

const rankedProviders = modelGroups
  .flatMap((group) => group.providers)
  .sort((a, b) => a.strength - b.strength || a.name.localeCompare(b.name));

for (const provider of rankedProviders) {
  const option = document.createElement("option");
  option.value = provider.name;
  option.textContent = "Strong " + provider.strength + " · " + provider.models[0] + " (" + provider.name + ")";
  chatModel.append(option);
}

function syncAccountViews(session, signedIn) {
  accountTab.textContent = signedIn ? session.name : "Sign up";
  document.querySelector("#account-heading").textContent = signedIn ? "Your account" : "Sign up to continue";
  chatLock.hidden = signedIn;
  chatApp.hidden = !signedIn;
  showTab(currentTab());
  if (!signedIn) return;

  chatUser.textContent = session.name;
  if (chatLog.childElementCount === 0) {
    addBubble(
      "Signed in as " + session.name + ". Ask what “Delete Everything” removes, which models are covered, or how tokens work.",
      "ai",
      "Assistant"
    );
  }
}

function addBubble(text, kind, label) {
  const bubble = document.createElement("div");
  bubble.className = "bubble " + kind;

  if (label) {
    const meta = document.createElement("span");
    meta.className = "bubble-meta";
    meta.textContent = label;
    bubble.append(meta);
  }

  bubble.append(document.createTextNode(text));
  chatLog.append(bubble);
  chatLog.scrollTop = chatLog.scrollHeight;
  return bubble;
}

function replyFor(question) {
  const q = question.toLowerCase();

  if (/(delete|erase|remove|reset|forget)/.test(q)) {
    return "Delete Everything removes your conversations, uploads, generated content, preferences, personalization data, account links and model memory, then resets connected models so they treat you as new. It cannot undo spent tokens, credits, charges or data a provider keeps on its own.";
  }
  if (/(model|rank|strong|powerful|best)/.test(q)) {
    return "The Models tab ranks providers by power: Strong 1 is the most capable tier and higher numbers are lighter models. GPT, Gemini and Claude sit in Strong 1.";
  }
  if (/(account|login|log in|sign ?up|token|password)/.test(q)) {
    return "An account needs a username (up to 200 characters) and a password (up to 50). Signing up or logging in issues a fresh session token, which you can copy from the Account tab. That token only keeps you signed in — it is not AI usage or credit.";
  }
  return "I answer from this site only. Ask what “Delete Everything” removes, which models are covered, or how accounts and tokens work.";
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;

  const session = loadSession();
  addBubble(question, "user", session ? session.name : "You");
  chatInput.value = "";
  addBubble(replyFor(question), "ai", chatModel.value || "Assistant");
});

renderSession();
showTab(currentTab());
