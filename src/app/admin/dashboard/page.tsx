'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Doctor, Patient, Booking } from '@/lib/types';
import {
  ShieldCheck,
  Stethoscope,
  Users,
  Calendar,
  Activity,
  CheckCircle2,
  XCircle,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { language, t } = useLanguage();
  const { user, role, loading: authLoading } = useAuth();

  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [specialtiesCount, setSpecialtiesCount] = useState(9);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'doctors' | 'bookings' | 'patients'>('doctors');

  const fetchOverview = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/overview');
      const data = await res.json();
      if (data.success) {
        setDoctors(data.doctors || []);
        setPatients(data.patients || []);
        setBookings(data.bookings || []);
        setSpecialtiesCount(data.stats?.specialtiesCount || 9);
      }
    } catch (err) {
      console.error('Failed to load admin overview', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  const handleToggleDoctorApproval = async (doctor: Doctor) => {
    const nextState = !doctor.isAdminApproved;
    try {
      const res = await fetch(`/api/doctors/${doctor.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isAdminApproved: nextState }),
      });
      const data = await res.json();
      if (data.success) {
        setDoctors((prev) =>
          prev.map((d) => (d.id === doctor.id ? { ...d, isAdminApproved: nextState } : d))
        );
      }
    } catch (err) {
      console.error('Failed to update doctor approval', err);
    }
  };

  if (!authLoading && (!user || role !== 'admin')) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-16 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 text-center space-y-4">
          <ShieldCheck className="w-12 h-12 text-purple-600 mx-auto" />
          <h1 className="text-xl font-black text-slate-900 dark:text-white">
            {language === 'ar' ? 'تسجيل دخول الأدمن مطلوب' : 'Admin Access Required'}
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'ar'
              ? 'يرجى تسجيل الدخول بحساب أدمن مسجل في Supabase للوصول إلى لوحة الإدارة.'
              : 'Please sign in with an Admin account registered in Supabase to access this panel.'}
          </p>
          <Link
            href="/login"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-bold bg-purple-600 text-white text-xs"
          >
            {t('login')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-100 dark:bg-purple-950/50 text-purple-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold text-purple-600 dark:text-purple-400 block">
                {language === 'ar' ? 'لوحة تحكم إدارة المنصة (Supabase Live)' : 'Platform Admin Panel (Supabase Live)'}
              </span>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white">
                {user?.name || (language === 'ar' ? 'مدير النظام' : 'System Admin')}
              </h1>
            </div>
          </div>

          <button
            onClick={fetchOverview}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>{language === 'ar' ? 'تحديث البيانات' : 'Refresh Data'}</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
              <Stethoscope className="w-4 h-4 text-raha-gold-500" />
              <span>{language === 'ar' ? 'الأطباء المسجلون' : 'Registered Doctors'}</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mt-2">{doctors.length}</div>
          </div>

          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
              <Users className="w-4 h-4 text-emerald-500" />
              <span>{language === 'ar' ? 'المرضى المسجلون' : 'Registered Patients'}</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mt-2">{patients.length}</div>
          </div>

          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
              <Calendar className="w-4 h-4 text-blue-500" />
              <span>{language === 'ar' ? 'إجمالي الحجوزات' : 'Total Bookings'}</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mt-2">{bookings.length}</div>
          </div>

          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
              <Activity className="w-4 h-4 text-purple-500" />
              <span>{language === 'ar' ? 'التخصصات المعتمدة' : 'Active Specialties'}</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mt-2">{specialtiesCount}</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 text-xs font-bold">
          <button
            onClick={() => setActiveTab('doctors')}
            className={`px-4 py-2.5 rounded-xl transition-all ${
              activeTab === 'doctors'
                ? 'bg-raha-gold-500 text-slate-950 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            {language === 'ar' ? `الأطباء (${doctors.length})` : `Doctors (${doctors.length})`}
          </button>
          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-4 py-2.5 rounded-xl transition-all ${
              activeTab === 'bookings'
                ? 'bg-raha-gold-500 text-slate-950 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            {language === 'ar' ? `الحجوزات (${bookings.length})` : `Bookings (${bookings.length})`}
          </button>
          <button
            onClick={() => setActiveTab('patients')}
            className={`px-4 py-2.5 rounded-xl transition-all ${
              activeTab === 'patients'
                ? 'bg-raha-gold-500 text-slate-950 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            {language === 'ar' ? `المرضى (${patients.length})` : `Patients (${patients.length})`}
          </button>
        </div>

        {/* Content */}
        {activeTab === 'doctors' && (
          <div className="space-y-3">
            {doctors.length === 0 ? (
              <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500">
                {language === 'ar' ? 'لا يوجد أطباء مسجلون في قاعدة البيانات بعد.' : 'No doctors registered yet.'}
              </div>
            ) : (
              doctors.map((doc) => (
                <div
                  key={doc.id}
                  className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {language === 'ar' ? doc.nameAr : doc.nameEn}
                      </h3>
                      {doc.isAdminApproved ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {language === 'ar' ? 'مفعل' : 'Approved'}
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-red-700 border border-red-200">
                          {language === 'ar' ? 'موقوف' : 'Suspended'}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {doc.email} • {doc.phone} • {doc.governorate} • {doc.primarySpecialty}
                    </p>
                  </div>

                  <button
                    onClick={() => handleToggleDoctorApproval(doc)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                      doc.isAdminApproved
                        ? 'bg-red-50 text-red-700 hover:bg-red-100'
                        : 'bg-emerald-600 text-white hover:bg-emerald-700'
                    }`}
                  >
                    {doc.isAdminApproved ? (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>{language === 'ar' ? 'إيقاف الحساب' : 'Suspend'}</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{language === 'ar' ? 'تفعيل الطبيب' : 'Approve'}</span>
                      </>
                    )}
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="space-y-3">
            {bookings.length === 0 ? (
              <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500">
                {language === 'ar' ? 'لا توجد حجوزات مسجلة بعد.' : 'No bookings recorded yet.'}
              </div>
            ) : (
              bookings.map((b) => (
                <div
                  key={b.id}
                  className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800">
                        {b.bookingNumber}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {b.patientName} → {b.doctorName}
                      </span>
                    </div>
                    <p className="text-slate-500 mt-1">
                      {b.date} ({b.timeSlot}) • {b.appointmentType} • {b.price} {t('egp')} • {b.status}
                    </p>
                  </div>

                  <Link
                    href={`/workspace/${b.id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-slate-800 dark:text-slate-200"
                  >
                    <span>{t('myWorkspace')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'patients' && (
          <div className="space-y-3">
            {patients.length === 0 ? (
              <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500">
                {language === 'ar' ? 'لا يوجد مرضى مسجلون بعد.' : 'No patients registered yet.'}
              </div>
            ) : (
              patients.map((p) => (
                <div
                  key={p.id}
                  className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs"
                >
                  <div className="font-bold text-slate-900 dark:text-white">{p.name}</div>
                  <div className="text-slate-500 mt-1">
                    {p.email} • {p.phone} • {p.governorate} • {p.age} {language === 'ar' ? 'سنة' : 'yrs'}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
