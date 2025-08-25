import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function RedirectPage() {
  const { code } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const links = JSON.parse(localStorage.getItem("links")) || {};
    if (links[code]) {
      
      links[code].clicks += 1;
      localStorage.setItem("links", JSON.stringify(links));

      
      window.location.href = links[code].url;
    } else {
     
      alert("Short link not found!");
      navigate("/");
    }
  }, [code, navigate]);

  return <p>Redirecting...</p>;
}

export default RedirectPage;
