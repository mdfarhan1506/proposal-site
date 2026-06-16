import Confetti from "react-confetti";
import { useState } from "react";

export default function SuccessScreen({
  name,
}: {
  name: string;
}) {
  const [showLetter, setShowLetter] =
    useState(false);

  return (
    <div
      style={{
  minHeight: "100vh",
  width: "100vw",
  margin: 0,
  padding: "30px",
  boxSizing: "border-box",
  background:
    "linear-gradient(135deg,#ff6ec4,#7873f5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
  color: "white",
  textAlign: "center",
}}
    >
      <Confetti />

      <div
        style={{
          fontSize: "70px",
          marginBottom: "15px",
        }}
      >
        🐻❤️
      </div>

      <h1
        style={{
          fontSize: "2.2rem",
          margin: "0 0 15px 0",
          lineHeight: "1.2",
        }}
      >
        Yay! I knew you'd say YES! 💖
      </h1>

      <p
        style={{
          maxWidth: "600px",
          fontSize: "20px",
          lineHeight: "1.6",
          marginBottom: "25px",
        }}
      >
        Thank you {name}.
        <br />
        You just made me the happiest person
        in the world.
        <br />
        I promise to cherish, respect and
        love you every day ❤️
      </p>

      <button
        onClick={() =>
          setShowLetter(!showLetter)
        }
        style={{
          padding: "14px 28px",
          borderRadius: "14px",
          border: "none",
          cursor: "pointer",
          background: "white",
          color: "#ff2d75",
          fontWeight: "bold",
          fontSize: "18px",
        }}
      >
        💌 Open Love Letter
      </button>

      {showLetter && (
        <div
          style={{
            marginTop: "25px",
            maxWidth: "700px",
            background:
              "rgba(255,255,255,0.15)",
            padding: "20px",
            borderRadius: "20px",
            backdropFilter: "blur(10px)",
            lineHeight: "1.8",
          }}
        >
          <h2>My Love ❤️</h2>

          <p>
            Thank you for saying yes.
            Every moment with you is special.
            I look forward to creating countless
            memories together and making every
            day beautiful with you by my side.
            ❤️
          </p>
        </div>
      )}
    </div>
  );
}