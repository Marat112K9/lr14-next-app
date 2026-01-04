export const metadata = { title: "About" };
import Navigation from "../_components/Navigation";

export default function Page() {
  return (
    <div>
      <Navigation />
      <main style={{ padding: 16 }}>
        <h1>About</h1>
        <p>Info about Wild Oasis.</p>
      </main>
    </div>
  );
}
