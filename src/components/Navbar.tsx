'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import {
  Globe,
  Sun,
  Moon,
  Menu,
  X,
  User,
  Stethoscope,
  CalendarCheck,
  Activity,
  LogOut,
  ChevronDown,
  Sparkles,
} from 'lucide-react';

export default function Navbar() {
  const { t, language, setLanguage, direction } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { user, role, logout, switchToDemoPatient, switchToDemoDoctor } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const pathname = usePathname();

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/#specialties', label: t('specialties') },
    { href: '/doctors', label: t('findDoctor') },
    {
      href: role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard',
      label: role === 'doctor' ? t('doctorDashboard') : t('myBookings'),
    },
    { href: '/workspace/booking-seed-1', label: t('myWorkspace') },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-raha-warm-200 dark:border-slate-800 transition-colors shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 xl:gap-4 h-20">
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="relative w-11 h-11 xl:w-12 xl:h-12 rounded-full overflow-hidden bg-white shadow-md border border-amber-200 flex items-center justify-center p-0.5 shrink-0 transition-transform group-hover:scale-105">
              <Image
                src="/images/raha-logo.png"
                alt="Raha تك - Official Logo"
                width={48}
                height={48}
                className="object-contain w-full h-full"
                priority
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-xl xl:text-2xl font-black tracking-tight text-slate-900 dark:text-white font-sans">
                  Raha <span className="text-raha-gold-500">تك</span>
                </span>
                <span className="inline-block px-1.5 py-0.5 text-[10px] font-bold rounded bg-raha-gold-100 text-raha-gold-800 dark:bg-raha-gold-900/50 dark:text-raha-gold-300">
                  REHAB
                </span>
              </div>
              <span className="hidden xl:block text-[11px] font-medium text-slate-500 dark:text-slate-400 -mt-0.5 tracking-tight whitespace-nowrap">
                {t('brandSlogan')}
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-2.5 xl:px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold whitespace-nowrap shrink-0 transition-all ${
                    isActive
                      ? 'text-raha-gold-700 dark:text-raha-gold-300 bg-raha-gold-50 dark:bg-raha-gold-950/40 shadow-sm'
                      : 'text-slate-700 dark:text-slate-200 hover:text-raha-gold-600 hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Tools: Language, Theme, Role Selector, CTA */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors"
              title={language === 'ar' ? 'Switch to English' : 'التحويل للعربية'}
            >
              <Globe className="w-4 h-4 text-raha-gold-500 shrink-0" />
              <span>{language === 'ar' ? 'English' : 'عربي'}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl shrink-0 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>

            {/* Demo Role Quick Switcher for Evaluators */}
            <div className="relative shrink-0">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-raha-gold-400 transition-colors"
              >
                {role === 'doctor' ? (
                  <Stethoscope className="w-3.5 h-3.5 text-raha-gold-500 shrink-0" />
                ) : (
                  <User className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                )}
                <span className="truncate max-w-[90px]">
                  {user ? user.name.split(' ')[0] : t('login')}
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-raha-gold-500/20 text-raha-gold-700 dark:text-raha-gold-300 font-bold">
                  {role === 'doctor' ? (language === 'ar' ? 'طبيب' : 'Dr') : (language === 'ar' ? 'مريض' : 'Patient')}
                </span>
                <ChevronDown className="w-3 h-3 opacity-60 shrink-0" />
              </button>

              {roleDropdownOpen && (
                <div
                  className={`absolute mt-2 w-64 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-2 z-50 text-xs ${
                    direction === 'rtl' ? 'left-0' : 'right-0'
                  }`}
                >
                  <div className="px-2 py-1.5 border-b border-slate-100 dark:border-slate-800 mb-1">
                    <p className="text-[11px] text-slate-400">
                      {language === 'ar' ? 'التبديل السريع لاختبار المنصة:' : 'Quick Switch for Testing:'}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      switchToDemoPatient();
                      setRoleDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-start transition-colors ${
                      role === 'patient'
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-emerald-500" />
                      <div>
                        <div className="font-semibold">محمود عثمان</div>
                        <div className="text-[10px] text-slate-400">مريض - انزلاق غضروفي</div>
                      </div>
                    </div>
                    {role === 'patient' && <span className="text-emerald-600 font-bold">✓</span>}
                  </button>

                  <button
                    onClick={() => {
                      switchToDemoDoctor();
                      setRoleDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-start transition-colors mt-1 ${
                      role === 'doctor'
                        ? 'bg-amber-50 dark:bg-amber-950/40 text-raha-gold-700 dark:text-raha-gold-300 font-bold'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Stethoscope className="w-4 h-4 text-raha-gold-500" />
                      <div>
                        <div className="font-semibold">د. كريم الهواري</div>
                        <div className="text-[10px] text-slate-400">استشاري علاج طبيعي</div>
                      </div>
                    </div>
                    {role === 'doctor' && <span className="text-raha-gold-600 font-bold">✓</span>}
                  </button>

                  <div className="border-t border-slate-100 dark:border-slate-800 mt-1 pt-1 flex flex-col gap-1">
                    <Link
                      href="/login"
                      onClick={() => setRoleDropdownOpen(false)}
                      className="w-full text-center py-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px]"
                    >
                      {t('login')} / {t('register')}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Primary Action Button */}
            <Link
              href="/doctors"
              className="flex items-center gap-2 px-3.5 xl:px-4 py-2.5 rounded-xl text-xs xl:text-sm font-bold whitespace-nowrap shrink-0 bg-raha-gold-500 hover:bg-raha-gold-600 text-slate-950 shadow-md shadow-raha-gold-500/20 hover:shadow-raha-gold-500/30 transition-all transform active:scale-95"
            >
              <CalendarCheck className="w-4 h-4 shrink-0" />
              <span>{t('bookNow')}</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold"
            >
              {language === 'ar' ? 'EN' : 'عربي'}
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Open menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-raha-gold-50 dark:hover:bg-slate-800"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <div className="text-xs text-slate-400 font-semibold px-2">
              {language === 'ar' ? 'التبديل السريع للمستخدم:' : 'Switch User Role:'}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  switchToDemoPatient();
                  setMobileMenuOpen(false);
                }}
                className={`p-2 rounded-xl text-xs font-bold border text-center ${
                  role === 'patient'
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                👤 مريض: محمود
              </button>
              <button
                onClick={() => {
                  switchToDemoDoctor();
                  setMobileMenuOpen(false);
                }}
                className={`p-2 rounded-xl text-xs font-bold border text-center ${
                  role === 'doctor'
                    ? 'border-raha-gold-500 bg-amber-50 dark:bg-amber-950/40 text-raha-gold-700 dark:text-raha-gold-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                🩺 طبيب: د. كريم
              </button>
            </div>

            <Link
              href="/doctors"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold bg-raha-gold-500 text-slate-950 shadow-md text-sm"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>{t('bookNow')}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
