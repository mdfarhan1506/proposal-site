import { useState } from "react";
import SuccessScreen from "../components/SuccessScreen";

const funnyMessages = [
  "Nice try 😜",
  "Please yaar 😏",
  "Try again 😂",
  "Kinder Joy dunga ❤️",
  "Bas YES bol do 🥺",
  "You're not escaping this 😆",
];

export default function ProposalPage({
  name,
}: {
  name: string;
}) {
  const [accepted, setAccepted] = useState(false);
  const [yesScale, setYesScale] = useState(1);
  const [message, setMessage] = useState("");

  const [position, setPosition] = useState({
    left: "0px",
    top: "0px",
  });

  const moveNoButton = () => {
    const randomX = Math.random() * 250 - 125;
    const randomY = Math.random() * 150 - 75;

    setPosition({
      left: `${randomX}px`,
      top: `${randomY}px`,
    });

    setMessage(
      funnyMessages[
        Math.floor(
          Math.random() * funnyMessages.length
        )
      ]
    );

    setYesScale((prev) =>
      Math.min(prev * 1.3, 20)
    );
  };

  if (accepted) {
    return <SuccessScreen name={name} />;
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#ff6ec4,#7873f5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textAlign: "center",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Floating Hearts */}
      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "fixed",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: `${14 + Math.random() * 20}px`,
            opacity: 0.6,
            pointerEvents: "none",
          }}
        >
          ❤️
        </div>
      ))}

      <div
        style={{
          maxWidth: "700px",
          padding: "20px",
          zIndex: 10,
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            marginBottom: "20px",
          }}
        >
          Will you forever be mine, {name}? ❤️
        </h1>

        <p
          style={{
            fontSize: "20px",
            marginBottom: "40px",
          }}
        >
          From the moment you entered my life,
          everything became brighter. Your smile,
          your kindness, and your presence make
          every day special. Today I have one
          question for you...
        </p>

        <div
          style={{
            position: "relative",
            minHeight: "250px",
          }}
        >
          <button
            onClick={() => setAccepted(true)}
            style={{
              transform: `scale(${yesScale})`,
              transformOrigin: "center",
              padding: "14px 28px",
              borderRadius: "14px",
              border: "none",
              cursor: "pointer",
              background: "#ff2d75",
              color: "white",
              fontWeight: "bold",
              fontSize: "18px",
              transition: "all .2s ease",
            }}
          >
            Yes ❤️
          </button>

          <button
            onMouseEnter={moveNoButton}
            onClick={moveNoButton}
            style={{
              position: "relative",
              left: position.left,
              top: position.top,
              marginLeft: "20px",
              padding: "14px 28px",
              borderRadius: "14px",
              border: "none",
              cursor: "pointer",
              background: "white",
              color: "#333",
              fontWeight: "bold",
            }}
          >
            No 😅
          </button>
        </div>

        <h2
          style={{
            marginTop: "30px",
            minHeight: "40px",
          }}
        >
          {message}
        </h2>
      </div>
    </div>
  );
}