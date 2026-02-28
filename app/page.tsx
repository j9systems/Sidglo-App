export default function Home() {
  return (
    <main className="min-h-screen p-10">
      <h1 className="text-3xl font-semibold">Sidglo</h1>
      <p className="mt-2 text-neutral-500">Next.js + Vercel</p>

      <div className="mt-6 flex gap-4">
        <a className="underline" href="/admin/forms">Admin</a>
        <a className="underline" href="/forms/standard">Form</a>
      </div>
    </main>
  );
}
