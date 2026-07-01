'use server'

import { revalidatePath } from 'next/cache'
import { prisma } from '@/src/lib/prisma'
import type { MenuItem } from '@/app/generated/prisma/client'

export async function getMenuItems(): Promise<MenuItem[]> {
  return prisma.menuItem.findMany({
    orderBy: { createdAt: 'asc' },
  })
}

export async function createMenuItem(
  formData: FormData
): Promise<{ success: boolean; message: string }> {
  try {
    const description = formData.get('description') as string | null

    await prisma.menuItem.create({
      data: {
        name: formData.get('name') as string,
        description: description || undefined,
        price: parseFloat(formData.get('price') as string),
        isSpicy: formData.get('isSpicy') === 'true',
      },
    })

    revalidatePath('/')
    return { success: true, message: 'המנה התווספה בהצלחה!' }
  } catch {
    return { success: false, message: 'שגיאה בהוספת המנה. נסה שוב.' }
  }
}

export async function deleteMenuItem(id: string): Promise<void> {
  await prisma.menuItem.delete({ where: { id } })
  revalidatePath('/')
}
