export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 space-y-8">
      <section>
        <h1 className="text-3xl font-semibold">Keystone Real‑Estate Hub</h1>
        <p className="mt-2 text-muted-foreground">
          Fast, professional, role‑based platform for realtors, lenders, contractors, investors, and clients.
        </p>
      </section>
      <section className="grid gap-6 sm:grid-cols-2">
        <a className="rounded-lg border p-6 hover:bg-accent" href="/realtor">Realtor Dashboard</a>
        <a className="rounded-lg border p-6 hover:bg-accent" href="/client">Client Portal</a>
      </section>
    </main>
  )
}
