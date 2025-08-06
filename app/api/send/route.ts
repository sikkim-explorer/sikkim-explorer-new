// app/api/send/route.ts

import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const {
      name,
      email,
      phone,
      startDate,
      endDate,
      packageClass,
      packagePreference,
      adults,
      children,
      message,
      type = 'inquiry', // or 'contact'
    } = body

    const adminEmail = 'budgetwanderertravel@gmail.com'
    const senderEmail = 'support@sikkimexplorer.com' // must be verified in Brevo

    const adminHtml = `
      <h2>New ${type === 'contact' ? 'Contact Message' : 'Trip Inquiry'}</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      ${
        type === 'inquiry'
          ? `
          <p><strong>Trip Start:</strong> ${startDate}</p>
          <p><strong>Trip End:</strong> ${endDate}</p>
          <p><strong>Package Class:</strong> ${packageClass}</p>
          <p><strong>Package Preference:</strong> ${packagePreference}</p>
          <p><strong>Adults:</strong> ${adults}</p>
          <p><strong>Children:</strong> ${children}</p>
        `
          : ''
      }
      <p><strong>Message:</strong><br>${message}</p>
    `

    const userHtml =
      type === 'inquiry'
        ? `
        <h2>We've received your package inquiry!</h2>
        <p>Hi ${name},</p>
        <p>Thanks for your interest in Sikkim Explorer. Our team will reach out to you soon.</p>
      `
        : `
        <h2>Thanks for contacting us!</h2>
        <p>Hi ${name},</p>
        <p>We’ve received your message and will get back to you as soon as possible.</p>
      `

    const sendEmail = async (toEmail: string, subject: string, html: string) => {
      await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': process.env.BREVO_API_KEY!,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sender: {
            name: 'Sikkim Explorer',
            email: senderEmail,
          },
          to: [{ email: toEmail }],
          subject,
          htmlContent: html,
        }),
      })
    }

    // Send email to admin
    await sendEmail(
      adminEmail,
      `📬 ${type === 'contact' ? 'Contact Message' : 'Trip Inquiry'} from ${name}`,
      adminHtml
    )

    // Send confirmation to user
    await sendEmail(
      email,
      `Sikkim Explorer — Thanks for reaching out, ${name}`,
      userHtml
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Email send error:', error)
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}
