import Link from "next/link";

export default function Navigation() {
  return (
    <nav style={{ padding: 16, borderBottom: "1px solid #ddd" }}>
      <ul
        style={{
          display: "flex",
          gap: 16,
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        <li><Link href="/">Home</Link></li>
        <li><Link href="/cabins">Cabins</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/account">Your account</Link></li>
      </ul>
    </nav>
  );
}
