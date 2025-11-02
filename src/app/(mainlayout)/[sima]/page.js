


import React from "react";

const Page = async ({ params }) => {
  const { sima } = params;

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${sima}`, {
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
        <p href="/" style={{ color: "blue", textDecoration: "underline" }}>
          Go Back Home
        </p>
      </div>
    );
  }
};

export default Page;
