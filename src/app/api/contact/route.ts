import { NextResponse } from 'next/server'

interface ContactFormData {
  name: string
  email: string
  company?: string
  service?: string
  budget?: string
  timeline?: string
  message: string
}

export async function POST(request: Request) {
  try {
    const data: ContactFormData = await request.json()

    // Validate required fields
    if (!data.name || !data.email || !data.message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Google Apps Script Web App URL - REPLACE THIS WITH YOUR URL
    const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL

    if (!GOOGLE_SCRIPT_URL) {
      console.error('GOOGLE_SCRIPT_URL not configured')
      return NextResponse.json(
        { error: 'Form submission not configured' },
        { status: 500 }
      )
    }

    // Prepare data for Google Sheet
    const sheetData = {
      timestamp: new Date().toISOString(),
      name: data.name,
      email: data.email,
      company: data.company || '',
      service: data.service || '',
      budget: data.budget || '',
      timeline: data.timeline || '',
      message: data.message,
    }

    // Send to Google Apps Script
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sheetData),
    })

    if (!response.ok) {
      throw new Error('Failed to submit to Google Sheet')
    }

    return NextResponse.json(
      { success: true, message: 'Form submitted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to submit form. Please try again.' },
      { status: 500 }
    )
  }
}