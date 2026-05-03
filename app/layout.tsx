import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Key Usage Budget Enforcer — Prevent API Cost Overruns',
  description: 'A smart proxy service that enforces dynamic budget limits on your API calls. Stop surprise bills with real-time monitoring and emergency shutoffs.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6a9cea77-de93-4548-b3b6-98b160c84920"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
