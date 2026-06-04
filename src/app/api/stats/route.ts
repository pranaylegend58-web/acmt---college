import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const [studentCount, teacherCount, courseCount, feedbackCount, complaintCount, pendingComplaints] = await Promise.all([
      db.user.count({ where: { role: 'STUDENT' } }),
      db.user.count({ where: { role: 'ADMIN' } }),
      db.course.count(),
      db.feedback.count(),
      db.complaint.count(),
      db.complaint.count({ where: { status: 'PENDING' } }),
    ])

    return NextResponse.json({
      students: studentCount,
      teachers: teacherCount,
      courses: courseCount,
      feedbacks: feedbackCount,
      complaints: complaintCount,
      pendingComplaints,
    })
  } catch (error) {
    console.error('Stats error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
