import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const complaints = await db.complaint.findMany({
      include: { user: { select: { name: true, email: true } } },
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json({ complaints })
  } catch (error) {
    console.error('Fetch complaints error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, message, userId } = body

    if (!name || !message) {
      return NextResponse.json({ error: 'Name and message are required' }, { status: 400 })
    }

    const complaint = await db.complaint.create({
      data: { name, message, userId: userId || null }
    })

    return NextResponse.json({ message: 'Complaint submitted successfully', complaint }, { status: 201 })
  } catch (error) {
    console.error('Submit complaint error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
