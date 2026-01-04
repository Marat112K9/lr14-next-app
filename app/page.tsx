export const metadata = { title: "Home" };
import Navigation from "./_components/Navigation";

export default function Page() {
  return (
    <div>
      <Navigation />
      <main style={{ padding: 16 }}>
        <h1>Home</h1>
        <p>Next.js App Router starter for ЛР-14.</p>
      </main>
    </div>
  );
}
