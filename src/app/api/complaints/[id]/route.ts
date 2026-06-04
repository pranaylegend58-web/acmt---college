import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()
    const { status } = body

    if (!['PENDING', 'IN_REVIEW', 'RESOLVED'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
    }

    const complaint = await db.complaint.update({
      where: { id },
      data: { status }
    })

    return NextResponse.json({ message: 'Complaint status updated', complaint })
  } catch (error) {
    console.error('Update complaint error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
