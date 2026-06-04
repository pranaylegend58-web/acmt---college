import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const notices = await db.notice.findMany({
      where: { active: true },
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json({ notices })
  } catch (error) {
    console.error('Fetch notices error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message } = body

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    const notice = await db.notice.create({ data: { message } })
    return NextResponse.json({ message: 'Notice created', notice }, { status: 201 })
  } catch (error) {
    console.error('Create notice error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
