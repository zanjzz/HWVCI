import type { Metadata } from 'next'
import { Alegreya_Sans } from 'next/font/google'
import './globals.css'

const alegreyaSans = Alegreya_Sans({
  subsets: ['latin'],
  weight: ['400', '700', '800'],
  variable: '--font-alegreya-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'HWVCI | House of Worship with Vision Church International',
  description:
    'A Christian church in Putatan, Muntinlupa. Sunday service is 9:30 AM to 12:00 PM, and everyone is welcome.',
  icons: {
    icon: [
      { url: '/favicon-light.png', media: '(prefers-color-scheme: light)' },
      { url: '/favicon-dark.png', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/apple-icon.png',
  },
}

// Runs before first paint so dark mode doesn't flash white
const themeScript = `try{if(localStorage.getItem('darkMode')==='true')document.documentElement.classList.add('dark')}catch(e){}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={alegreyaSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
