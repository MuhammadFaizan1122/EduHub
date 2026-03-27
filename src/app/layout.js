import './globals.css'
import { Sora } from 'next/font/google'
import { AuthProvider } from '@/context/AuthContext';
import { Providers } from '@/components/Providers';

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sora',
})

export const metadata = {
  title: 'EduFlow - Learning Platform',
  description: 'Premium learning experience',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${sora.variable} font-sans antialiased`}>
        <Providers>
          <AuthProvider>
            {children}
          </AuthProvider>
        </Providers>
      </body>
    </html>
  )
}
