export default function FloatingHearts() {
  return (
    <>
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "fixed",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: "20px",
            pointerEvents: "none",
          }}
        >
          ❤️
        </div>
      ))}
    </>
  );
}