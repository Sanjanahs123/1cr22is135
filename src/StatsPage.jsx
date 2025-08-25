import React from "react";
import { useParams } from "react-router-dom";

function StatsPage() {
  const { code } = useParams();
  const links = JSON.parse(localStorage.getItem("links")) || {};
  const data = links[code];

  if (!data) {
    return <p style={{ textAlign: "center", marginTop: "50px" }}>No stats found for this code.</p>;
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Stats for /r/{code}</h2>
      <p><b>Original URL:</b> {data.url}</p>
      <p><b>Total Clicks:</b> {data.clicks}</p>
    </div>
  );
}

export default StatsPage;
