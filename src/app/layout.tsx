import type { Metadata } from 'next';
import { Cairo, Inter } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MedicalSafetyBanner from '@/components/MedicalSafetyBanner';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
  weight: ['400', '600', '700', '900'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Raha تك — From First Diagnosis to Full Recovery',
  description:
    'Raha تك (من التشخيص الأول حتى التعافي التام) — المنصة الرقمية المتخصصة الأولى للعلاج الطبيعي والتأهيل الحركي في مصر والشرق الأوسط.',
  icons: {
    icon: '/images/raha-logo.png',
    apple: '/images/raha-logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col font-arabic bg-raha-warm-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
        <LanguageProvider>
          <ThemeProvider>
            <AuthProvider>
              {/* Medical Safety Disclaimer Top Banner */}
              <MedicalSafetyBanner />
              {/* Official Responsive Navbar */}
              <Navbar />
              {/* Main Content Area */}
              <main className="flex-1">{children}</main>
              {/* Official Footer with 9 Specialties & Disclaimers */}
              <Footer />
            </AuthProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
