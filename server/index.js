import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { Resend } from 'resend'

const PORT = process.env.PORT || 3001
const RESEND_API_KEY = process.env.RESEND_API_KEY
const CONTACT_EMAIL = process.env.CONTACT_EMAIL
const RESEND_FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev'
const CORS_ORIGIN = process.env.CORS_ORIGIN

const CONTACT_REASON_LABELS = {
  research: 'Research suggestion',
  data: 'Data collaboration',
  benchmark: 'Benchmark question',
  tool: 'Tool feedback',
  general: 'General question',
}

const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null

if (!RESEND_API_KEY) {
  console.warn('[contact-api] RESEND_API_KEY is not set — /api/contact will return an error until it is configured.')
}
if (!CONTACT_EMAIL) {
  console.warn('[contact-api] CONTACT_EMAIL is not set — /api/contact will return an error until it is configured.')
}

const app = express()

app.use(express.json())

app.use(
  cors({
    // If CORS_ORIGIN is set (comma-separated list), only allow those origins.
    // Otherwise reflect the request origin — fine for a low-risk contact endpoint,
    // but set CORS_ORIGIN explicitly in production once the frontend domain is known.
    origin: CORS_ORIGIN ? CORS_ORIGIN.split(',').map((origin) => origin.trim()) : true,
    methods: ['GET', 'POST', 'OPTIONS'],
  }),
)

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.post('/api/contact', async (req, res) => {
  const body = req.body ?? {}
  const reason = typeof body.reason === 'string' ? body.reason.trim() : ''
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const company = typeof body.company === 'string' ? body.company.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  const fieldErrors = {}
  if (!name) fieldErrors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fieldErrors.email = 'Please enter a valid email.'
  if (!message) fieldErrors.message = 'Please add a short message.'

  if (Object.keys(fieldErrors).length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Please fix the highlighted fields and try again.',
      fieldErrors,
    })
  }

  if (!resend || !CONTACT_EMAIL) {
    console.error('[contact-api] Cannot send: missing RESEND_API_KEY or CONTACT_EMAIL environment variable.')
    return res.status(500).json({
      success: false,
      error: 'The contact form is not configured yet. Please try again later.',
    })
  }

  const reasonLabel = CONTACT_REASON_LABELS[reason] || 'General question'

  try {
    const { error } = await resend.emails.send({
      from: `RevXForge Contact Form <${RESEND_FROM_EMAIL}>`,
      to: CONTACT_EMAIL,
      replyTo: email,
      subject: `New contact form submission: ${reasonLabel}`,
      html: `
        <h2>New RevXForge contact form submission</h2>
        <p><strong>Reason:</strong> ${escapeHtml(reasonLabel)}</p>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Company:</strong> ${escapeHtml(company || '—')}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
      `,
    })

    if (error) {
      console.error('[contact-api] Resend returned an error:', error)
      return res.status(502).json({
        success: false,
        error: 'We could not send your message right now. Please try again shortly.',
      })
    }

    return res.status(200).json({ success: true })
  } catch (err) {
    console.error('[contact-api] Unexpected error sending contact email:', err)
    return res.status(500).json({
      success: false,
      error: 'Something went wrong. Please try again shortly.',
    })
  }
})

app.listen(PORT, () => {
  console.log(`RevXForge contact API listening on port ${PORT}`)
})
