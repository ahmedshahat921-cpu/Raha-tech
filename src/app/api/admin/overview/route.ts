import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const [doctors, patients, bookings, specialties] = await Promise.all([
      db.getDoctors(true),
      db.getPatients(),
      db.getBookings(),
      db.getSpecialties(),
    ]);

    return NextResponse.json({
      success: true,
      stats: {
        doctorsCount: doctors.length,
        patientsCount: patients.length,
        bookingsCount: bookings.length,
        specialtiesCount: specialties.length,
      },
      doctors,
      patients,
      bookings,
      specialties,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
