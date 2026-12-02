import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fileType, fileName, bookingId, patientId, doctorId } = body;

    if (!fileType || !fileName) {
      return NextResponse.json({ success: false, error: 'File type and name are required' }, { status: 400 });
    }

    const { preliminaryAnalysis, confidence } = await db.analyzeMedicalScanAI(fileType, fileName);

    let createdRecord = null;
    if (bookingId && patientId && doctorId) {
      createdRecord = await db.addReportRecord({
        bookingId,
        patientId,
        doctorId,
        documentType: fileType,
        fileUrl: `/uploads/${fileName}`,
        fileName,
        aiPreliminaryAnalysis: preliminaryAnalysis,
        isDoctorApproved: false,
      });
    }

    return NextResponse.json({
      success: true,
      analysis: preliminaryAnalysis,
      confidence,
      reportRecord: createdRecord,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
