import { Resend } from 'resend'

// Simple in-memory rate limiter (resets on cold start, ~5-15 min window on Vercel)
const submissions = new Map()

function isRateLimited(email) {
  const now = Date.now()
  const dayMs = 24 * 60 * 60 * 1000
  const key = email.toLowerCase().trim()

  if (!submissions.has(key)) {
    submissions.set(key, [])
  }

  // Clean old entries
  const times = submissions.get(key).filter(t => now - t < dayMs)
  submissions.set(key, times)

  // Max 4 submissions per email per day
  if (times.length >= 4) {
    return true
  }

  times.push(now)
  return false
}

export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { name, phone, email, service, day, message, honeypot } = req.body

  // Honeypot check - if filled, it's a bot
  if (honeypot) {
    // Pretend success to fool the bot
    return res.status(200).json({ success: true })
  }

  // Validate required fields
  if (!name || !phone || !service) {
    return res.status(400).json({ error: 'Name, phone, and service are required.' })
  }

  // Basic email format check if provided
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email format.' })
  }

  // Rate limit check (by email or phone if no email)
  const rateLimitKey = email || phone
  if (isRateLimited(rateLimitKey)) {
    return res.status(429).json({
      error: 'You have already submitted multiple requests today. Please call us at (540) 316-0994 for immediate assistance.'
    })
  }

  // Send email via Resend
  try {
    const resend = new Resend(process.env.RESEND_API_KEY)

    await resend.emails.send({
      from: 'Appointment Request <onboarding@resend.dev>',
      to: 'urgentdentalcareus@gmail.com',
      subject: `New Appointment Request: ${name} - ${service}`,
      html: `
        <h2>New Appointment Request</h2>
        <table style="border-collapse:collapse;width:100%;max-width:500px;">
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Name</td><td style="padding:8px;border-bottom:1px solid #eee;">${name}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Phone</td><td style="padding:8px;border-bottom:1px solid #eee;"><a href="tel:${phone}">${phone}</a></td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Email</td><td style="padding:8px;border-bottom:1px solid #eee;">${email || 'Not provided'}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Service</td><td style="padding:8px;border-bottom:1px solid #eee;">${service}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Preferred Day</td><td style="padding:8px;border-bottom:1px solid #eee;">${day || 'No preference'}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Message</td><td style="padding:8px;border-bottom:1px solid #eee;">${message || 'None'}</td></tr>
        </table>
        <p style="color:#888;font-size:12px;margin-top:20px;">Sent from the Urgent Dental Care website appointment form.</p>
      `,
    })

    return res.status(200).json({ success: true })
  } catch (error) {
    console.error('Email send error:', error)
    return res.status(500).json({ error: 'Failed to send. Please call us at (540) 316-0994.' })
  }
}
