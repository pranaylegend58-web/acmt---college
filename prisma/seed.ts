import { PrismaClient } from '@prisma/client'
import { createHash } from 'crypto'

const prisma = new PrismaClient()

async function main() {
  const adminPassword = createHash('sha256').update('admin123').digest('hex')

  await prisma.user.upsert({
    where: { email: 'admin@acmt.edu' },
    update: {},
    create: {
      name: 'Dr. V. R. Raut',
      email: 'admin@acmt.edu',
      password: adminPassword,
      role: 'ADMIN',
    }
  })

  const studentPassword = createHash('sha256').update('student123').digest('hex')

  await prisma.user.upsert({
    where: { email: 'student@acmt.edu' },
    update: {},
    create: {
      name: 'Rahul Sharma',
      email: 'student@acmt.edu',
      password: studentPassword,
      role: 'STUDENT',
      course: 'BCA',
      phone: '9999999999',
    }
  })

  const courses = [
    { name: 'BCA - Bachelor of Computer Applications', duration: '3 Years', description: 'Focuses on programming, software development, database management, networking and web development.', category: 'UG' },
    { name: 'BBA (Hons.)', duration: '3 Years', description: 'Management based course covering business administration, marketing, finance and entrepreneurship.', category: 'UG' },
    { name: 'B.Com (Computer Applications)', duration: '3 Years', description: 'Commerce education with computer application skills, accounting, taxation and business management.', category: 'UG' },
    { name: 'B.Sc Biotechnology', duration: '3 Years', description: 'Practical lab learning in biotechnology with modern equipment and research opportunities.', category: 'UG' },
    { name: 'B.Sc Microbiology', duration: '3 Years', description: 'Study of microorganisms with practical applications in health, environment and industry.', category: 'UG' },
    { name: 'B.Sc Bio-Computer', duration: '3 Years', description: 'Combination of biological sciences with computer applications for modern research.', category: 'UG' },
    { name: 'B.Sc Maths-Computer', duration: '3 Years', description: 'Mathematics combined with computer science for analytical and programming careers.', category: 'UG' },
    { name: 'B.Sc Maths-Plain', duration: '3 Years', description: 'Pure mathematics with practical applications and research opportunities.', category: 'UG' },
    { name: 'M.Sc Biotechnology', duration: '2 Years', description: 'Advanced postgraduate education in biotechnology with research and lab work.', category: 'PG' },
    { name: 'M.Sc Chemistry', duration: '2 Years', description: 'Advanced studies in chemistry including organic, inorganic and physical chemistry.', category: 'PG' },
    { name: 'M.Sc Botany', duration: '2 Years', description: 'Advanced plant science studies with research and field work.', category: 'PG' },
    { name: 'M.Sc Mathematics', duration: '2 Years', description: 'Advanced mathematical studies for research and academic careers.', category: 'PG' },
    { name: 'M.Sc Microbiology', duration: '2 Years', description: 'Advanced microbiology for research, clinical and industrial applications.', category: 'PG' },
    { name: 'M.Com', duration: '2 Years', description: 'Advanced commerce studies including finance, accounting and business research.', category: 'PG' },
    { name: 'PGDCA', duration: '1 Year', description: 'Professional computer application course for IT and office administration careers.', category: 'Diploma' },
    { name: 'MCM', duration: '2 Years', description: 'Master in Computer Management for IT and management careers.', category: 'PG' },
  ]

  for (const course of courses) {
    await prisma.course.create({ data: course })
  }

  const notices = [
    { message: '🎓 Admissions Open for 2026-27 Session | Scholarship Available | New Computer Lab Added', active: true },
    { message: '📢 Annual Sports Week starting from 15th July 2026. Register now!', active: true },
    { message: '📚 New Digital Library access available for all students.', active: true },
  ]

  for (const notice of notices) {
    await prisma.notice.create({ data: notice })
  }

  console.log('Seed data created successfully!')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
