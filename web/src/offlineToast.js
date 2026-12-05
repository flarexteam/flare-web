const OFFLINE_STATUS = new Set([502, 503, 504, 520, 521, 522, 523, 524, 530]);
const TEXT = { az: "Server oflayndır", en: "Server is offline", tr: "Sunucu çevrimdışı" };
let last = 0;

export function notifyOffline() {
  const now = Date.now();
  if (now - last < 15000) return;
  last = now;
  let lang = "az";
  try {
    lang = localStorage.getItem("flare_lang") || "az";
  } catch {}
  const el = document.createElement("div");
  el.className = "flare-toast";
  el.textContent = TEXT[lang] || TEXT.en;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 4000);
}

export function isOfflineError(err) {
  if (!err || err.name === "AbortError") return false;
  if (err.status !== undefined) return OFFLINE_STATUS.has(err.status);
  return err instanceof TypeError;
}

const originalFetch = window.fetch.bind(window);
window.fetch = async (input, init) => {
  const url = typeof input === "string" ? input : input?.url || "";
  const isApi = url.includes("/api/");
  try {
    const res = await originalFetch(input, init);
    if (isApi && OFFLINE_STATUS.has(res.status)) notifyOffline();
    return res;
  } catch (err) {
    if (isApi && isOfflineError(err)) notifyOffline();
    throw err;
  }
};