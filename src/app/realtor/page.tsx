import { seedDeals } from '@/lib/seed'
export default function RealtorDashboard() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-semibold">Realtor Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {seedDeals.map((d) => (
          <div key={d.id} className="rounded-lg border p-4">
            <div className="font-medium">{d.title}</div>
            <div className="text-sm text-muted-foreground">Stage: {d.stage}</div>
          </div>
        ))}
      </div>
    </main>
  )
}
