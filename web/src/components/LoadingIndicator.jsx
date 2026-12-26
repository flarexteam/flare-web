import { useEffect, useState } from "react";
import { getRandomPhrase } from "../data/loadingPhrases";
import "./LoadingIndicator.css";

export default function LoadingIndicator({ lang, startedAt, sources }) {
  const [phrase, setPhrase] = useState(() => getRandomPhrase(lang));
  const [elapsed, setElapsed] = useState(() => Date.now() - startedAt);

  useEffect(() => {
    const phraseTimer = setInterval(() => setPhrase(getRandomPhrase(lang)), 2500);
    return () => clearInterval(phraseTimer);
  }, [lang]);

  useEffect(() => {
    const tick = setInterval(() => setElapsed(Date.now() - startedAt), 100);
    return () => clearInterval(tick);
  }, [startedAt]);

  return (
    <div className="message-bubble assistant loading flare-wait">
      <span className="morph" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>{sources ? "Searching" : phrase}...</span>
      <span className="timer">{(elapsed / 1000).toFixed(1)}s</span>
      {sources?.length > 0 && (
        <span className="search-icons">
          {sources.map((domain) => (
            <img key={domain} src={`https://icons.duckduckgo.com/ip3/${domain}.ico`} alt={domain} title={domain} />
          ))}
        </span>
      )}
    </div>
  );
}