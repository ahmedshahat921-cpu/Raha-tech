'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth, UserRole } from '@/context/AuthContext';
import {
  User,
  Stethoscope,
  ArrowRight,
  ArrowLeft,
  Lock,
  Mail,
  ShieldCheck,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';

export default function LoginPage() {
  const { t, language, direction } = useLanguage();
  const { loginAsPatient, loginAsDoctor, switchToDemoPatient, switchToDemoDoctor } = useAuth();
  const router = useRouter();

  const [selectedRole, setSelectedRole] = useState<UserRole>('patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      if (selectedRole === 'patient') {
        loginAsPatient({
          id: 'patient-custom',
          name: email.split('@')[0] || 'مريض جديد',
          email,
          phone: '+20100000000',
          age: 32,
          gender: 'male',
          governorate: 'cairo',
          createdAt: new Date().toISOString(),
        });
        router.push('/patient/dashboard');
      } else {
        loginAsDoctor({
          id: 'doc-custom',
          nameAr: 'د. ' + (email.split('@')[0] || 'طبيب متخصص'),
          nameEn: 'Dr. Specialist',
          email,
          phone: '+201012345678',
          whatsapp: '201012345678',
          age: 40,
          gender: 'male',
          governorate: 'cairo',
          clinicAddress: {
            address: 'القاهرة، مدينة نصر',
            area: 'مدينة نصر',
            street: 'شارع عباس العقاد',
            details: 'المركز الطبي',
          },
          onlineAvailable: true,
          classification: 'specialized',
          primarySpecialty: 'orthopedic',
          profilePhoto: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&auto=format&fit=crop&q=80',
          verification: {
            type: 'practice_license',
            documentUrl: '/docs/sample.pdf',
            documentName: 'ترخيص مزاولة المهنة',
            isVerified: true,
            verificationConfidence: 96,
            hasOfficialStampOrSignature: true,
          },
          pricing: {
            inClinic: 400,
            online: 300,
            session: 350,
            followUp: 200,
          },
          rating: 4.9,
          reviewsCount: 45,
          yearsOfExperience: 12,
          aboutAr: 'أخصائي علاج طبيعي وتأهيل حركي',
          aboutEn: 'Physiotherapist & Rehabilitation Specialist',
          supportedConditionsAr: ['آلام الظهر', 'خشونة الركبة'],
          supportedConditionsEn: ['Back pain', 'Knee arthritis'],
          createdAt: new Date().toISOString(),
        });
        router.push('/doctor/dashboard');
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-raha-warm-50/60 to-white dark:from-slate-950 dark:to-slate-900 py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center transition-colors">
      <div className="w-full max-w-xl space-y-8">
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <div className="relative w-14 h-14 rounded-full overflow-hidden bg-white shadow-md border border-amber-200 p-0.5">
              <Image
                src="/images/raha-logo.png"
                alt="Raha تك Logo"
                width={56}
                height={56}
                className="object-contain w-full h-full"
              />
            </div>
            <div className="text-start">
              <span className="text-2xl font-black text-slate-900 dark:text-white">
                Raha <span className="text-raha-gold-500">تك</span>
              </span>
              <p className="text-xs text-raha-gold-600 dark:text-raha-gold-400 font-semibold">
                {t('brandSlogan')}
              </p>
            </div>
          </Link>

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            {t('roleQuestion')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            {t('roleQuestionSubtitle')}
          </p>
        </div>

        {/* Role Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Patient Card */}
          <div
            onClick={() => setSelectedRole('patient')}
            className={`p-5 rounded-3xl cursor-pointer border-2 transition-all relative ${
              selectedRole === 'patient'
                ? 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/20 shadow-md ring-2 ring-emerald-500/20'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 hover:border-slate-300'
            }`}
          >
            {selectedRole === 'patient' && (
              <span className="absolute top-4 end-4 text-emerald-600 font-bold">
                <CheckCircle className="w-5 h-5 fill-emerald-100 dark:fill-emerald-900" />
              </span>
            )}
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 flex items-center justify-center mb-3">
              <User className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {t('patientRole')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              {t('patientRoleDesc')}
            </p>
          </div>

          {/* Doctor Card */}
          <div
            onClick={() => setSelectedRole('doctor')}
            className={`p-5 rounded-3xl cursor-pointer border-2 transition-all relative ${
              selectedRole === 'doctor'
                ? 'border-raha-gold-500 bg-amber-50/40 dark:bg-amber-950/20 shadow-md ring-2 ring-raha-gold-500/20'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 hover:border-slate-300'
            }`}
          >
            {selectedRole === 'doctor' && (
              <span className="absolute top-4 end-4 text-raha-gold-600 font-bold">
                <CheckCircle className="w-5 h-5 fill-amber-100 dark:fill-amber-900" />
              </span>
            )}
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-raha-gold-600 flex items-center justify-center mb-3">
              <Stethoscope className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {t('doctorRole')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              {t('doctorRoleDesc')}
            </p>
          </div>
        </div>

        {/* Quick Demo Login Pills for Instant Hackathon Testing */}
        <div className="p-3.5 rounded-2xl bg-amber-100/60 dark:bg-slate-800/80 border border-amber-200 dark:border-slate-700 text-xs">
          <p className="font-bold text-slate-700 dark:text-slate-300 mb-2">
            ⚡ {language === 'ar' ? 'تسجيل دخول تجريبي فوري بنقرة واحدة:' : 'Instant Demo 1-Click Access:'}
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                switchToDemoPatient();
                router.push('/patient/dashboard');
              }}
              className="py-2 px-3 rounded-xl bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold border border-slate-200 dark:border-slate-600 hover:border-emerald-500 flex items-center justify-center gap-1.5 shadow-sm"
            >
              <User className="w-3.5 h-3.5 text-emerald-500" />
              <span>{language === 'ar' ? 'دخول كمريض (محمود)' : 'Login as Patient'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                switchToDemoDoctor();
                router.push('/doctor/dashboard');
              }}
              className="py-2 px-3 rounded-xl bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold border border-slate-200 dark:border-slate-600 hover:border-raha-gold-500 flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Stethoscope className="w-3.5 h-3.5 text-raha-gold-500" />
              <span>{language === 'ar' ? 'دخول كطبيب (د. كريم)' : 'Login as Doctor'}</span>
            </button>
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t('loginTitle')} ({selectedRole === 'doctor' ? t('doctorRole') : t('patientRole')})
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t('email')}
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={selectedRole === 'doctor' ? 'doctor@raha-tech.com' : 'patient@raha-tech.com'}
                  className="w-full px-3.5 py-2.5 ps-10 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-raha-gold-500"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute top-3 start-3.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t('password')}
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 ps-10 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-raha-gold-500"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute top-3 start-3.5" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-bold bg-raha-gold-500 hover:bg-raha-gold-600 text-slate-950 shadow-md text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              {loading ? (
                <span>{t('loading')}</span>
              ) : (
                <>
                  <span>
                    {selectedRole === 'patient' ? t('continueAsPatient') : t('continueAsDoctor')}
                  </span>
                  {direction === 'rtl' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </>
              )}
            </button>
          </form>

          {/* Registration Link */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400">
            <span>{t('dontHaveAccount')} </span>
            {selectedRole === 'doctor' ? (
              <Link
                href="/register/doctor"
                className="font-bold text-raha-gold-600 dark:text-raha-gold-400 hover:underline"
              >
                {t('doctorRegistrationTitle')}
              </Link>
            ) : (
              <Link
                href="/register/patient"
                className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                {t('patientRegistrationTitle')}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
