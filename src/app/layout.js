import './globals.css'
import { AuthProvider } from '@/context/AuthContext';
import { Providers } from '@/components/Providers';

export const metadata = {
  title: 'EduFlow - Learning Platform',
  description: 'Premium learning experience',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <AuthProvider>
            {children}
          </AuthProvider>
        </Providers>
      </body>
    </html>
  )
}
