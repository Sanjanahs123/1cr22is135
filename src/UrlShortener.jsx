import React, { useState } from "react";

function UrlShortener() {
  const [url, setUrl] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [message, setMessage] = useState("");

  const handleShorten = () => {
    if (!url) {
      setMessage("Please enter a URL");
      return;
    }

    
    const code = shortCode || Math.random().toString(36).substring(2, 6);


    const links = JSON.parse(localStorage.getItem("links")) || {};
    if (links[code]) {
      setMessage("Short code already exists! Try another.");
      return;
    }

    links[code] = { url, clicks: 0 };
    localStorage.setItem("links", JSON.stringify(links));

    setMessage(`Shortened! Open http://localhost:5173/r/${code}`);
    setUrl("");
    setShortCode("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>URL Shortener</h2>
      <input
        type="text"
        placeholder="Enter URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ padding: "8px", width: "300px" }}
      />
      <br /><br />
      <input
        type="text"
        placeholder="Custom short code (optional)"
        value={shortCode}
        onChange={(e) => setShortCode(e.target.value)}
        style={{ padding: "8px", width: "300px" }}
      />
      <br /><br />
      <button onClick={handleShorten} style={{ padding: "10px 20px" }}>
        Shorten
      </button>
      <p style={{ marginTop: "20px", color: "green" }}>{message}</p>
    </div>
  );
}

export default UrlShortener;
