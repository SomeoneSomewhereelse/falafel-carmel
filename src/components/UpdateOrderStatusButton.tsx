'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { updateOrderStatus } from '@/src/actions/orderActions'

export default function UpdateOrderStatusButton({ orderId }: { orderId: string }) {
  const [loading, setLoading] = useState(false)

  async function handleClick() {
    setLoading(true)
    const result = await updateOrderStatus(orderId, 'READY')
    if (result.success) {
      toast.success(result.message)
    } else {
      toast.error(result.message)
    }
    setLoading(false)
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
    >
      {loading ? 'מעדכן...' : 'סמן כמוכן'}
    </button>
  )
}
