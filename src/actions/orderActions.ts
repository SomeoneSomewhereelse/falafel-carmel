'use server'

import { revalidatePath } from 'next/cache'
import { prisma } from '@/src/lib/prisma'
import type { MenuItem } from '@/app/generated/prisma/client'

export async function getOrders(): Promise<MenuItem[]> {
  return prisma.menuItem.findMany({
    orderBy: { createdAt: 'desc' },
  })
}

export async function updateOrderStatus(
  id: string,
  status: string
): Promise<{ success: boolean; message: string }> {
  try {
    await prisma.menuItem.update({
      where: { id },
      data: { isReady: status === 'READY' },
    })
    revalidatePath('/kitchen')
    revalidatePath('/')
    return { success: true, message: 'הסטטוס עודכן בהצלחה!' }
  } catch {
    return { success: false, message: 'שגיאה בעדכון הסטטוס.' }
  }
}
