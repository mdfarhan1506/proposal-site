import { useState } from "react";
export default function GeneratorPage() {
  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const generateLink = () => {
    if (!name.trim()) return;
    const proposalLink =
      window.location.origin +
      "/?name=" +
      encodeURIComponent(name);
    setLink(proposalLink);
  };
  const copyLink = async () => {
    await navigator.clipboard.writeText(link);
    alert("Link copied ❤️");
  };
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#ff6ec4,#7873f5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(12px)",
          borderRadius: "24px",
          padding: "30px",
          width: "100%",
          maxWidth: "450px",
          textAlign: "center",
          color: "white",
          boxSizing: "border-box",
          boxShadow:
            "0 8px 32px rgba(0,0,0,0.15)",
        }}
      >
        <h1
          style={{
            fontSize: "2.2rem",
            marginBottom: "20px",
          }}
        >
          Create Proposal Link ❤️
        </h1>
        <input
          type="text"
          placeholder="Enter her name..."
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "12px",
            border: "none",
            outline: "none",
            boxSizing: "border-box",
            marginBottom: "15px",
          }}
        />
        <button
          onClick={generateLink}
          style={{
            padding: "12px 24px",
            borderRadius: "12px",
            border: "none",
            cursor: "pointer",
            background: "#ff2d75",
            color: "white",
            fontWeight: "bold",
          }}
        >
          Generate Link ❤️
        </button>
        {link && (
          <>
            <p
              style={{
                marginTop: "20px",
                wordBreak: "break-word",
                fontSize: "14px",
              }}
            >
              {link}
            </p>
            <button
              onClick={copyLink}
              style={{
                marginTop: "15px",
                padding: "10px 20px",
                borderRadius: "12px",
                border: "none",
                cursor: "pointer",
                background: "white",
                color: "#ff2d75",
                fontWeight: "bold",
              }}
            >
              Copy Link 📋
            </button>
          </>
        )}
      </div>
    </div>
  );
}