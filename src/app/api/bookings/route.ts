import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const doctorId = searchParams.get('doctorId');
    const patientId = searchParams.get('patientId');

    let bookings;
    if (doctorId) {
      bookings = await db.getBookingsByDoctorId(doctorId);
    } else if (patientId) {
      bookings = await db.getBookingsByPatientId(patientId);
    } else {
      bookings = await db.getBookings();
    }

    return NextResponse.json({ success: true, count: bookings.length, bookings });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const createdBooking = await db.createBooking(body);
    return NextResponse.json({ success: true, booking: createdBooking }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
