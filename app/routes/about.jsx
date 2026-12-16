export function meta() {
  return [{ title: "O blogu" }];
}

export default function About() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">O blogu</h1>
      <p>Blog o motorkách – recenze, zkušenosti a tipy.</p>
    </main>
  );
}