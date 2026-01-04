"use client";

import { useState } from "react";

export default function Counter({ totalUsers }: { totalUsers: number }) {
  const [count, setCount] = useState(0);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 12 }}>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>
      <span>Users from server: {totalUsers}</span>
    </div>
  );
}
