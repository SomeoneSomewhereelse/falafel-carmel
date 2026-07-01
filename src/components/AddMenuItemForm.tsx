'use client'

import { useRef } from 'react'
import { useFormStatus } from 'react-dom'
import { toast } from 'sonner'
import { createMenuItem } from '@/src/actions/menuActions'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-lg bg-orange-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:opacity-50"
    >
      {pending ? 'מוסיף מנה...' : 'הוסף מנה'}
    </button>
  )
}

export default function AddMenuItemForm() {
  const formRef = useRef<HTMLFormElement>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const result = await createMenuItem(formData)
    if (result.success) {
      toast.success(result.message)
      formRef.current?.reset()
    } else {
      toast.error(result.message)
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-orange-100"
    >
      <h2 className="mb-5 text-lg font-semibold text-stone-800">הוספת מנה חדשה</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-stone-700" htmlFor="name">
            שם המנה
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="פלאפל בפיתה"
            className="rounded-lg border border-stone-200 px-3 py-2 text-sm text-stone-800 placeholder:text-stone-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-stone-700" htmlFor="price">
            מחיר (₪)
          </label>
          <input
            id="price"
            name="price"
            type="number"
            required
            min="0"
            step="0.01"
            placeholder="25.00"
            className="rounded-lg border border-stone-200 px-3 py-2 text-sm text-stone-800 placeholder:text-stone-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
          />
        </div>

        <div className="flex flex-col gap-1 sm:col-span-2">
          <label className="text-sm font-medium text-stone-700" htmlFor="description">
            תיאור
          </label>
          <input
            id="description"
            name="description"
            type="text"
            placeholder="תיאור קצר של המנה (לא חובה)"
            className="rounded-lg border border-stone-200 px-3 py-2 text-sm text-stone-800 placeholder:text-stone-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-stone-700">
          <input
            name="isSpicy"
            type="checkbox"
            value="true"
            className="h-4 w-4 rounded accent-orange-600"
          />
          🌶️ מנה חריפה
        </label>

        <SubmitButton />
      </div>
    </form>
  )
}
