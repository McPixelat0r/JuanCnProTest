import { seedEvents } from '@/lib/seed'
export default function ClientPortal() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-semibold">Client Portal</h1>
      <ul className="space-y-3">
        {seedEvents.map((e) => (
          <li key={e.id} className="rounded-lg border p-4">
            <div className="font-medium">{e.title}</div>
            <div className="text-sm text-muted-foreground">
              {new Date(e.start).toLocaleString()} – {new Date(e.end).toLocaleTimeString()}
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}
