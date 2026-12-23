import { useEffect, useState } from "react";
import "./AppPromo.css";

const APK = "/download/fcom.apk";
const KEY = "flare_fcom_later";
const WAIT = 3 * 24 * 60 * 60 * 1000;
const TEXT = {
  az: ["FCom tətbiqini endir", "Mesajlaşma, qruplar, statuslar, zənglər və daxili AI bir tətbiqdə.", "Endir", "Sonra"],
  en: ["Get the FCom app", "Messaging, groups, statuses, calls and built-in AI in one app.", "Download", "Later"],
  tr: ["FCom uygulamasını indir", "Mesajlaşma, gruplar, durumlar, aramalar ve yerleşik AI tek uygulamada.", "İndir", "Sonra"],
};

export default function AppPromo({ lang }) {
  const [open, setOpen] = useState(false);
  const [title, body, download, later] = TEXT[lang] || TEXT.en;

  useEffect(() => {
    let last = 0;
    try {
      last = Number(localStorage.getItem(KEY)) || 0;
    } catch {}
    if (Date.now() - last < WAIT) return;
    fetch(APK, { method: "HEAD" })
      .then((r) => setOpen(r.ok && (r.headers.get("content-type") || "").includes("android")))
      .catch(() => {});
  }, []);

  function close() {
    try {
      localStorage.setItem(KEY, String(Date.now()));
    } catch {}
    setOpen(false);
  }

  if (!open) return null;
  return (
    <div className="promo-backdrop" role="dialog" aria-modal="true">
      <div className="promo-card">
        <h2>{title}</h2>
        <p>{body}</p>
        <a className="promo-download" href={APK} download="FCom.apk" onClick={close}>{download}</a>
        <button type="button" className="promo-later" onClick={close}>{later}</button>
      </div>
    </div>
  );
}
