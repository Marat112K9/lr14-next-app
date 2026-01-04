export const metadata = { title: "Account" };
import Navigation from "../_components/Navigation";

export default function Page() {
  return (
    <div>
      <Navigation />
      <main style={{ padding: 16 }}>
        <h1>Your account</h1>
        <p>Account page.</p>
      </main>
    </div>
  );
}
