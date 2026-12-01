'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Doctor, Patient } from '@/lib/types';

export type UserRole = 'patient' | 'doctor';

interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  doctorData?: Doctor;
  patientData?: Patient;
}

interface AuthContextType {
  user: AuthUser | null;
  role: UserRole | null;
  loginAsPatient: (patient: Patient) => void;
  loginAsDoctor: (doctor: Doctor) => void;
  logout: () => void;
  switchToDemoPatient: () => void;
  switchToDemoDoctor: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('raha_auth_user');
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse auth user', e);
      }
    } else {
      // Default to demo patient for an immediate seamless experience
      const defaultPatient: AuthUser = {
        id: 'patient-demo-1',
        name: 'محمود أحمد عثمان',
        email: 'patient@raha-tech.com',
        role: 'patient',
        phone: '+201005544332',
      };
      setUser(defaultPatient);
      localStorage.setItem('raha_auth_user', JSON.stringify(defaultPatient));
    }
  }, []);

  const loginAsPatient = (patient: Patient) => {
    const authUser: AuthUser = {
      id: patient.id,
      name: patient.name,
      email: patient.email,
      role: 'patient',
      phone: patient.phone,
      patientData: patient,
    };
    setUser(authUser);
    localStorage.setItem('raha_auth_user', JSON.stringify(authUser));
  };

  const loginAsDoctor = (doctor: Doctor) => {
    const authUser: AuthUser = {
      id: doctor.id,
      name: doctor.nameAr,
      email: doctor.email,
      role: 'doctor',
      phone: doctor.phone,
      doctorData: doctor,
    };
    setUser(authUser);
    localStorage.setItem('raha_auth_user', JSON.stringify(authUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('raha_auth_user');
  };

  const switchToDemoPatient = () => {
    const demoPatient: AuthUser = {
      id: 'patient-demo-1',
      name: 'محمود أحمد عثمان',
      email: 'patient@raha-tech.com',
      role: 'patient',
      phone: '+201005544332',
    };
    setUser(demoPatient);
    localStorage.setItem('raha_auth_user', JSON.stringify(demoPatient));
  };

  const switchToDemoDoctor = () => {
    const demoDoctor: AuthUser = {
      id: 'doc-1',
      name: 'د. كريم عبد الرحمن الهواري',
      email: 'karim.hawary@example.com',
      role: 'doctor',
      phone: '+201012345678',
    };
    setUser(demoDoctor);
    localStorage.setItem('raha_auth_user', JSON.stringify(demoDoctor));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || null,
        loginAsPatient,
        loginAsDoctor,
        logout,
        switchToDemoPatient,
        switchToDemoDoctor,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
