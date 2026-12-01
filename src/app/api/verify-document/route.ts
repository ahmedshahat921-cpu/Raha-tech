import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { docType, fileName, doctorName } = body;

    if (!docType || !fileName) {
      return NextResponse.json({ success: false, error: 'Document type and file name are required' }, { status: 400 });
    }

    const verificationResult = await db.verifyDoctorDocumentAI(docType, fileName, doctorName);
    return NextResponse.json({ success: true, verification: verificationResult });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
