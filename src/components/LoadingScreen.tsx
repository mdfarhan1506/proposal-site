export default function LoadingScreen() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#ff6ec4,#7873f5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        color: "white",
      }}
    >
      <div
        style={{
          fontSize: "80px",
          animation: "pulse 1s infinite",
        }}
      >
        ❤️
      </div>

      <h1>Loading your surprise...</h1>
    </div>
  );
}