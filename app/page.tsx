import { getMenuItems } from '@/src/actions/menuActions'
import type { MenuItem } from '@/app/generated/prisma/client'
import AddMenuItemForm from '@/src/components/AddMenuItemForm'

export default async function Home() {
  const items = await getMenuItems()

  return (
    <div className="min-h-screen bg-amber-50">
      <header className="bg-orange-600 px-6 py-8 text-center shadow-md">
        <h1 className="text-4xl font-bold tracking-tight text-white">
          🧆 פלאפל כרמל
        </h1>
        <p className="mt-1 text-orange-100 text-sm">
          מהר הכרמל עד הצלחת
        </p>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 space-y-8">
        <AddMenuItemForm />

        {items.length === 0 ? (
          <p className="text-center text-lg text-stone-500">
            התפריט ריק כרגע — חזור מאוחר יותר.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item: MenuItem) => (
              <div
                key={item.id}
                className="flex flex-col rounded-2xl bg-white shadow-sm ring-1 ring-orange-100 transition hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2 rounded-t-2xl bg-orange-50 px-5 pt-5 pb-3">
                  <h2 className="text-lg font-semibold leading-snug text-stone-800">
                    {item.name}
                  </h2>
                  <div className="flex gap-1">
                    {item.isSpicy && (
                      <span title="מנה חריפה" className="text-xl leading-none">🌶️</span>
                    )}
                    {item.isReady && (
                      <span title="מוכן" className="text-xl leading-none">✅</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-3 px-5 py-4">
                  {item.description && (
                    <p className="text-sm leading-relaxed text-stone-500">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="border-t border-orange-100 px-5 py-3">
                  <span className="text-lg font-bold text-orange-600">
                    ₪{item.price.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
