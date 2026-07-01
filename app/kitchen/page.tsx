import { getOrders } from '@/src/actions/orderActions'
import UpdateOrderStatusButton from '@/src/components/UpdateOrderStatusButton'

export default async function KitchenPage() {
  const orders = await getOrders()

  return (
    <div className="min-h-screen bg-stone-900">
      <header className="bg-stone-800 px-6 py-6 shadow-md">
        <h1 className="text-2xl font-bold tracking-tight text-white">👨‍🍳 מטבח כרמל</h1>
        <p className="mt-1 text-sm text-stone-400">הזמנות פעילות</p>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8">
        {orders.length === 0 ? (
          <p className="text-center text-stone-400 text-lg">אין הזמנות כרגע.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl bg-stone-800 p-5 shadow ring-1 ring-stone-700"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold text-white">
                      {order.name}
                      {order.isSpicy && <span className="ml-2">🌶️</span>}
                    </p>
                    {order.description && (
                      <p className="mt-0.5 text-sm text-stone-400">{order.description}</p>
                    )}
                    <p className="mt-1 text-sm font-medium text-orange-400">
                      ₪{order.price.toFixed(2)}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    {order.isReady ? (
                      <span className="rounded-full bg-green-900 px-3 py-1 text-sm font-semibold text-green-300">
                        מוכן ✅
                      </span>
                    ) : (
                      <UpdateOrderStatusButton orderId={order.id} />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
