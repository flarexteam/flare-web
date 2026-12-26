export default function Home({ greeting, t, onPick }) {
  return (
    <div className="home">
      <div className="home-hero">
        <img className="home-spark" src="/flare-logo.svg" width="52" height="40" alt="" />
        <h1 className="home-greet">{greeting}</h1>
      </div>
      <div className="home-chips">
        {t.suggestions.map((item) => (
          <button key={item.title} className="home-chip" onClick={() => onPick(item.prompt)}>
            {item.title}
          </button>
        ))}
      </div>
    </div>
  );
}