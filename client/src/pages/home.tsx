export default function Home() {
  return (
    <iframe
      src="/game/index.html"
      title="Friday Night Funkin Game"
      allow="autoplay; fullscreen"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        border: 'none',
        margin: 0,
        padding: 0
      }}
      data-testid="iframe-game"
    />
  );
}
