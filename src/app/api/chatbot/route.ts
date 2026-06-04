import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message } = body

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    const zai = await ZAI.create()

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are a helpful assistant for Atash College of Management & Technology (ACMT), Pandhurna, Madhya Pradesh, India.

Key information about ACMT:
- Affiliated to Dr. Harisingh Gour Vishwavidyalaya, Sagar (Central University) & Recognized by Government of Madhya Pradesh
- Principal: Dr. V. R. Raut, Vice Principal: Mrs. P. V. Raut, HOD: Mrs. P. S. Paliwal
- Phone: 9993455698, 9584793740, 8827571645
- Email: atashcollege@rediffmail.com
- Address: Nagpur Road, Pandhurna, Madhya Pradesh
- Courses: BCA, BBA (Hons.), B.Com (Computer Applications), B.Sc (Biotechnology, Microbiology, Bio-Computer, Maths-Computer, Maths-Plain), M.Sc (Biotechnology, Chemistry, Botany, Mathematics, Microbiology), M.Com, PGDCA, MCM
- Facilities: Free WiFi, Digital Library, Computer Labs, Transport, Sports Area, Cafeteria, Smart Classrooms, Medical Facility, 24x7 Security, Cultural Activities, Annual Sports Fest, Seminar Hall
- Admissions Open for 2026-27 Session with Scholarships Available
- 21+ Years of Excellence, 5000+ Students, 40+ Faculty, 95% Result Rate

Answer questions about the college, admissions, courses, facilities, and help students. Be friendly and helpful. Keep responses concise.`
        },
        { role: 'user', content: message }
      ],
    })

    const reply = completion.choices[0]?.message?.content || 'I am sorry, I could not process your request. Please call us at +91 9584793740 for assistance.'
    return NextResponse.json({ reply })
  } catch (error) {
    console.error('Chatbot error:', error)
    return NextResponse.json({ reply: 'I am currently unavailable. Please call us at +91 9584793740 for assistance.' }, { status: 200 })
  }
}
