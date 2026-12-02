import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ bookingId: string }> }
) {
  try {
    const { bookingId } = await params;
    const booking = await db.getBookingById(bookingId);
    if (!booking) {
      return NextResponse.json({ success: false, error: 'Booking not found' }, { status: 404 });
    }

    const [doctor, exercises, romPoints, reports, feedbacks] = await Promise.all([
      db.getDoctorById(booking.doctorId),
      db.getExercisesByBookingId(bookingId),
      db.getRomPoints(bookingId),
      db.getReportsByBookingId(bookingId),
      db.getFeedbacksByBookingId(bookingId),
    ]);

    return NextResponse.json({
      success: true,
      booking,
      doctor,
      exercises,
      romPoints,
      reports,
      feedbacks,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ bookingId: string }> }
) {
  try {
    const { bookingId } = await params;
    const body = await request.json();
    const { action } = body;

    if (action === 'add_exercise') {
      const exercise = await db.addExercise({
        bookingId,
        titleAr: body.titleAr,
        titleEn: body.titleEn,
        targetArea: body.targetArea,
        targetJoint: body.targetJoint,
        repetitions: Number(body.repetitions) || 10,
        sets: Number(body.sets) || 3,
        frequency: body.frequency || 'يومياً',
        instructionStepsAr: body.instructionStepsAr || [],
        instructionStepsEn: body.instructionStepsEn || [],
        imageUrls: body.imageUrls || [
          'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=400&auto=format&fit=crop&q=80',
        ],
        targetRomAngle: Number(body.targetRomAngle) || 60,
        cautionNotesAr: body.cautionNotesAr || '',
        cautionNotesEn: body.cautionNotesEn || '',
      });
      return NextResponse.json({ success: true, exercise });
    }

    if (action === 'add_feedback') {
      const feedback = await db.addFeedback({
        bookingId,
        sessionDate: body.sessionDate || new Date().toISOString().split('T')[0],
        experiencedPain: Boolean(body.experiencedPain),
        painLocation: body.painLocation || '',
        painLevel: Number(body.painLevel) || 0,
        difficultyLevel: body.difficultyLevel || 'moderate',
        patientComments: body.patientComments || '',
        doctorReviewed: false,
      });
      return NextResponse.json({ success: true, feedback });
    }

    if (action === 'approve_report') {
      const { reportId, doctorComments } = body;
      const approvedReport = await db.approveReportRecord(reportId, doctorComments);
      return NextResponse.json({ success: true, report: approvedReport });
    }

    if (action === 'add_rom') {
      const point = {
        date: body.date || new Date().toISOString().split('T')[0],
        sessionNumber: Number(body.sessionNumber) || 1,
        measuredAngle: Number(body.measuredAngle) || 45,
        targetAngle: Number(body.targetAngle) || 80,
        jointName: body.jointName || 'المدى الحركي المستهدف',
      };
      await db.addRomPoint(bookingId, point);
      return NextResponse.json({ success: true, point });
    }

    return NextResponse.json({ success: false, error: 'Unknown action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
