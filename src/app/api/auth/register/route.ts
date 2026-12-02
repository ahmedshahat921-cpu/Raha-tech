import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { role, email, password, fullName, phone } = body;

    if (!email || !password || !role) {
      return NextResponse.json(
        { success: false, error: 'Email, password, and role are required' },
        { status: 400 }
      );
    }

    if (!['patient', 'doctor', 'admin'].includes(role)) {
      return NextResponse.json(
        { success: false, error: 'Invalid role specified' },
        { status: 400 }
      );
    }

    // 1. Create real user in Supabase Auth
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        role,
        full_name: fullName || email.split('@')[0],
        phone: phone || '',
      },
    });

    if (authError || !authData.user) {
      return NextResponse.json(
        { success: false, error: authError?.message || 'Failed to create auth user' },
        { status: 400 }
      );
    }

    const userId = authData.user.id;

    // 2. Ensure profile row exists
    await supabaseAdmin
      .from('profiles')
      .upsert({
        id: userId,
        role,
        full_name: fullName || email.split('@')[0],
        email,
        phone: phone || '',
      });

    // 3. Create role-specific record
    if (role === 'patient') {
      const patient = await db.createPatient({
        userId,
        name: fullName,
        email,
        phone: phone || '',
        age: Number(body.age) || 30,
        gender: body.gender || 'male',
        governorate: body.governorate || 'cairo',
        medicalConditions: body.medicalConditions || [],
      });
      return NextResponse.json({ success: true, userId, role, patient }, { status: 201 });
    }

    if (role === 'doctor') {
      const doctor = await db.createDoctor({
        userId,
        nameAr: body.nameAr || fullName,
        nameEn: body.nameEn || fullName,
        email,
        phone: body.phone || phone || '',
        whatsapp: body.whatsapp || (body.phone || phone || '').replace(/[^0-9]/g, ''),
        age: Number(body.age) || 35,
        gender: body.gender || 'male',
        governorate: body.governorate || 'cairo',
        clinicAddress: body.clinicAddress || {
          address: '',
          area: '',
          street: '',
          details: '',
        },
        onlineAvailable: body.onlineAvailable ?? true,
        classification: body.classification || 'general',
        primarySpecialty: body.primarySpecialty || 'orthopedic',
        additionalSpecialties: body.additionalSpecialties || [],
        profilePhoto:
          body.profilePhoto ||
          'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&auto=format&fit=crop&q=80',
        verification: body.verification || {},
        pricing: body.pricing || { inClinic: 300, online: 250, session: 300, followUp: 200 },
        rating: 5.0,
        reviewsCount: 0,
        yearsOfExperience: Number(body.yearsOfExperience) || 1,
        aboutAr: body.aboutAr || '',
        aboutEn: body.aboutEn || '',
        supportedConditionsAr: body.supportedConditionsAr || [],
        supportedConditionsEn: body.supportedConditionsEn || [],
        isAdminApproved: true,
      });
      return NextResponse.json({ success: true, userId, role, doctor }, { status: 201 });
    }

    // Admin role
    return NextResponse.json({ success: true, userId, role }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Registration failed' },
      { status: 500 }
    );
  }
}
