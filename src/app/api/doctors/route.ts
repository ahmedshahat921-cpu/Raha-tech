import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const specialty = searchParams.get('specialty');
    const governorate = searchParams.get('governorate');
    const classification = searchParams.get('classification');
    const search = searchParams.get('search')?.toLowerCase() || '';
    const includeUnapproved = searchParams.get('includeUnapproved') === 'true';

    let doctors = await db.getDoctors(includeUnapproved);

    if (specialty && specialty !== 'all') {
      doctors = doctors.filter((doc) => {
        const isSpecializedInIt =
          doc.primarySpecialty === specialty ||
          (doc.additionalSpecialties && doc.additionalSpecialties.includes(specialty as any));
        const isGeneral =
          doc.classification === 'general' || doc.classification === 'general_specialized';
        return isSpecializedInIt || isGeneral;
      });
    }

    if (governorate && governorate !== 'all') {
      doctors = doctors.filter((doc) => doc.governorate.toLowerCase() === governorate.toLowerCase());
    }

    if (classification && classification !== 'all') {
      doctors = doctors.filter((doc) => doc.classification === classification);
    }

    if (search) {
      doctors = doctors.filter((doc) => {
        const matchName =
          doc.nameAr.toLowerCase().includes(search) ||
          doc.nameEn.toLowerCase().includes(search);
        const matchConditions =
          doc.supportedConditionsAr.some((c) => c.toLowerCase().includes(search)) ||
          doc.supportedConditionsEn.some((c) => c.toLowerCase().includes(search));
        const matchAbout =
          doc.aboutAr.toLowerCase().includes(search) ||
          doc.aboutEn.toLowerCase().includes(search);
        return matchName || matchConditions || matchAbout;
      });
    }

    return NextResponse.json({ success: true, count: doctors.length, doctors });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const createdDoctor = await db.createDoctor(body);
    return NextResponse.json({ success: true, doctor: createdDoctor }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
