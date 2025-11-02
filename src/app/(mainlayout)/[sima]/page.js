


import React from "react";

const Page = async ({ params }) => {
  const { sima } = params;

  try {
    const res = await fetch(`http://localhost:3004/cloth/${sima}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to load item");
    }

    const data = await res.json();

    if (!data || !data.slug) {
      throw new Error("Item not found");
    }

    return (
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <h1>{data.slug}</h1>
      </div>
    );
  } catch (error) {
    return (
      <div style={{ textAlign: "center", padding: "2rem", color: "crimson" }}>
        <h2>⚠️ Error</h2>
        <p>{error.message}</p>
        <a href="/" style={{ color: "blue", textDecoration: "underline" }}>
          Go Back Home
        </a>
      </div>
    );
  }
};

export default Page;
