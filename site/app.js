const modelGroups = [
  {
    name: "Frontier model labs",
    description: "General-purpose chat, reasoning, coding and multimodal model families.",
    providers: [
      { name: "OpenAI", url: "https://openai.com", models: ["GPT", "o-series", "Codex", "DALL·E", "Sora", "Whisper"] },
      { name: "Google", url: "https://ai.google.dev/", models: ["Gemini", "Gemma", "Imagen"] },
      { name: "Anthropic", url: "https://www.anthropic.com/claude", models: ["Claude"] },
      { name: "Microsoft", url: "https://azure.microsoft.com/en-us/products/ai-foundry", models: ["MAI", "Phi", "Copilot-supported models"] },
      { name: "Meta", url: "https://www.llama.com", models: ["Llama", "Meta AI"] },
      { name: "xAI", url: "https://x.ai", models: ["Grok"] },
      { name: "Mistral AI", url: "https://mistral.ai/models", models: ["Mistral", "Mixtral", "Magistral", "Codestral", "Ministral"] },
      { name: "DeepSeek", url: "https://www.deepseek.com", models: ["DeepSeek"] }
    ]
  },
  {
    name: "Cloud and platform providers",
    description: "Model families served through hosted APIs and cloud platforms.",
    providers: [
      { name: "Alibaba Cloud", url: "https://qwen.ai", models: ["Qwen"] },
      { name: "Amazon Web Services", url: "https://aws.amazon.com/bedrock/", models: ["Nova", "Titan"] },
      { name: "NVIDIA", url: "https://www.nvidia.com/en-us/ai/", models: ["Nemotron"] },
      { name: "Cohere", url: "https://cohere.com", models: ["Command", "Aya"] },
      { name: "Perplexity", url: "https://www.perplexity.ai", models: ["Sonar"] },
      { name: "Replit", url: "https://replit.com", models: ["Replit AI"] },
      { name: "AI21 Labs", url: "https://www.ai21.com", models: ["Jamba"] }
    ]
  },
  {
    name: "Image, video and audio generation",
    description: "Model families that produce images, video, music and speech.",
    providers: [
      { name: "Stability AI", url: "https://stability.ai", models: ["Stable Diffusion", "Stable Audio"] },
      { name: "Black Forest Labs", url: "https://bfl.ai", models: ["FLUX"] },
      { name: "Adobe", url: "https://www.adobe.com/products/firefly.html", models: ["Firefly"] },
      { name: "Runway", url: "https://runwayml.com", models: ["Runway"] },
      { name: "Midjourney", url: "https://www.midjourney.com", models: ["Midjourney"] },
      { name: "ElevenLabs", url: "https://elevenlabs.io", models: ["ElevenLabs"] }
    ]
  },
  {
    name: "Regional and conversational AI",
    description: "Assistants and model families from regional and consumer platforms.",
    providers: [
      { name: "Character.AI", url: "https://character.ai", models: ["Character.AI"] },
      { name: "Baidu", url: "https://ernie.baidu.com", models: ["ERNIE"] },
      { name: "Tencent", url: "https://hunyuan.tencent.com", models: ["Hunyuan"] },
      { name: "Huawei", url: "https://www.huaweicloud.com/intl/en-us/product/pangu.html", models: ["Pangu"] },
      { name: "Moonshot AI", url: "https://www.kimi.com", models: ["Kimi"] },
      { name: "Base44", url: "https://www.Base44.cn", models: ["Base 1"] },
      { name: "MiniMax", url: "https://www.minimax.io", models: ["MiniMax"] }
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
  const target = tabNames.includes(name) ? name : "overview";
  for (const panel of panels) panel.hidden = panel.dataset.panel !== target;
  for (const tab of tabs) {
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
showTab(currentTab());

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

    for (const provider of group.providers) {
      const item = document.createElement("li");
      item.className = "provider";

      const link = document.createElement("a");
      link.href = provider.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = provider.name;

      const models = document.createElement("span");
      models.className = "models";
      models.textContent = provider.models.join(" · ");

      item.append(link, models);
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

async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(salt + ":" + password);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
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

function renderSession() {
  const session = loadSession();
  const signedIn = Boolean(session && session.name && session.token);
  authForms.hidden = signedIn;
  sessionCard.hidden = !signedIn;
  if (signedIn) {
    sessionName.textContent = session.name;
    sessionToken.textContent = session.token;
  }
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
  const hash = await hashPassword(password, salt);
  const token = randomHex(24);
  users.push({ name, salt, hash, token, createdAt: new Date().toISOString() });
  saveUsers(users);
  saveSession({ name, token });

  signupForm.reset();
  setMessage(signupMessage, "", null);
  setMessage(sessionMessage, "Account created — a fresh access token was issued.", "ok");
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

  const hash = await hashPassword(password, user.salt);
  if (hash !== user.hash) return setMessage(loginMessage, "That password is not correct.", "error");

  user.token = randomHex(24);
  saveUsers(users);
  saveSession({ name: user.name, token: user.token });

  loginForm.reset();
  setMessage(loginMessage, "", null);
  setMessage(sessionMessage, "Logged in — a fresh access token was issued.", "ok");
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

renderSession();
