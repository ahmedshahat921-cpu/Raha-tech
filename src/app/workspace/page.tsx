'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { Booking } from '@/lib/types';
import { Activity, Calendar, User } from 'lucide-react';

export default function WorkspaceIndexPage() {
  const router = useRouter();
  const { user, role, loading: authLoading } = useAuth();
  const { language, t } = useLanguage();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      setChecking(false);
      return;
    }

    const query =
      role === 'doctor' && user.doctorData?.id
        ? `?doctorId=${user.doctorData.id}`
        : `?patientId=${user.id}`;

    fetch(`/api/bookings${query}`)
      .then((res) => res.json())
      .then((data) => {
        const list: Booking[] = data.bookings || [];
        const approved = list.find((b) => b.status === 'approved') || list[0];
        if (approved) {
          router.replace(`/workspace/${approved.id}`);
        } else {
          setChecking(false);
        }
      })
      .catch(() => setChecking(false));
  }, [user, role, authLoading, router]);

  if (authLoading || checking) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <Activity className="w-8 h-8 text-raha-gold-500 animate-spin mx-auto" />
          <p className="text-xs font-semibold text-slate-500">{t('loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 text-center space-y-4">
        <Activity className="w-12 h-12 text-raha-gold-500 mx-auto" />
        <h1 className="text-xl font-black text-slate-900 dark:text-white">
          {t('workspaceTitle')}
        </h1>
        {!user ? (
          <>
            <p className="text-xs text-slate-500">
              {language === 'ar'
                ? 'يرجى تسجيل الدخول للوصول إلى مساحة المتابعة الطبية الخاصة بك.'
                : 'Please sign in to access your shared rehabilitation follow-up workspace.'}
            </p>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-raha-gold-500 text-slate-950 text-xs"
            >
              <User className="w-4 h-4" />
              <span>{t('login')}</span>
            </Link>
          </>
        ) : (
          <>
            <p className="text-xs text-slate-500">
              {language === 'ar'
                ? 'لا توجد حجوزات معتمدة لديك حتى الآن. احجز مع طبيب علاج طبيعي لبدء رحلة المتابعة.'
                : 'You have no active bookings yet. Book an appointment with a physiotherapist to unlock your workspace.'}
            </p>
            <Link
              href="/doctors"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-raha-gold-500 text-slate-950 text-xs"
            >
              <Calendar className="w-4 h-4" />
              <span>{t('findDoctor')}</span>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
