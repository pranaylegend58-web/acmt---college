import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const courses = await db.course.findMany({ orderBy: { category: 'asc' } })
    return NextResponse.json({ courses })
  } catch (error) {
    console.error('Fetch courses error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
