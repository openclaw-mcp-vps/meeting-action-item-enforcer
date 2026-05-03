import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Meeting Action Item Enforcer — Ensure action items actually get done',
  description: 'Extracts action items from meeting transcripts and sends automated follow-ups until marked complete. Built for team leads and project managers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="99d01480-52ca-435e-a1c5-1f6e598103dd"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
