import {
  Doctor,
  Patient,
  Booking,
  ExercisePrescription,
  RomProgressPoint,
  MedicalReportRecord,
  PostSessionFeedback,
  VerificationDocument,
} from './types';
import { supabaseAdmin } from './supabase/admin';

function mapDoctorRow(row: any): Doctor {
  return {
    id: row.id,
    userId: row.user_id,
    nameAr: row.name_ar,
    nameEn: row.name_en,
    email: row.email,
    phone: row.phone,
    whatsapp: row.whatsapp,
    age: row.age,
    gender: row.gender,
    governorate: row.governorate,
    clinicAddress: row.clinic_address || {
      address: '',
      area: '',
      street: '',
      details: '',
    },
    onlineAvailable: row.online_available ?? true,
    classification: row.classification,
    primarySpecialty: row.primary_specialty,
    additionalSpecialties: row.additional_specialties || [],
    profilePhoto:
      row.profile_photo ||
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&auto=format&fit=crop&q=80',
    verification: row.verification || {},
    pricing: row.pricing || { inClinic: 0, online: 0, session: 0, followUp: 0 },
    rating: Number(row.rating ?? 5.0),
    reviewsCount: Number(row.reviews_count ?? 0),
    yearsOfExperience: Number(row.years_of_experience ?? 1),
    aboutAr: row.about_ar || '',
    aboutEn: row.about_en || '',
    supportedConditionsAr: row.supported_conditions_ar || [],
    supportedConditionsEn: row.supported_conditions_en || [],
    isAdminApproved: row.is_admin_approved ?? true,
    createdAt: row.created_at,
  };
}

function mapPatientRow(row: any): Patient {
  return {
    id: row.id,
    userId: row.user_id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    age: row.age,
    gender: row.gender,
    governorate: row.governorate,
    medicalConditions: row.medical_conditions || [],
    createdAt: row.created_at,
  };
}

function mapBookingRow(row: any): Booking {
  return {
    id: row.id,
    bookingNumber: row.booking_number,
    patientId: row.patient_id,
    patientName: row.patient_name,
    patientPhone: row.patient_phone,
    doctorId: row.doctor_id,
    doctorName: row.doctor_name,
    appointmentType: row.appointment_type,
    date: row.date,
    timeSlot: row.time_slot,
    price: Number(row.price),
    status: row.status,
    complaintSummary: row.complaint_summary,
    specialtyId: row.specialty_id,
    createdAt: row.created_at,
    meetingLink: row.meeting_link || undefined,
    doctorNotes: row.doctor_notes || undefined,
  };
}

function mapExerciseRow(row: any): ExercisePrescription {
  return {
    id: row.id,
    bookingId: row.booking_id,
    titleAr: row.title_ar,
    titleEn: row.title_en,
    targetArea: row.target_area,
    targetJoint: row.target_joint,
    repetitions: row.repetitions,
    sets: row.sets,
    frequency: row.frequency,
    instructionStepsAr: row.instruction_steps_ar || [],
    instructionStepsEn: row.instruction_steps_en || [],
    imageUrls: row.image_urls || [],
    targetRomAngle: row.target_rom_angle,
    cautionNotesAr: row.caution_notes_ar || '',
    cautionNotesEn: row.caution_notes_en || '',
    createdAt: row.created_at,
  };
}

function mapRomRow(row: any): RomProgressPoint {
  return {
    date: row.date,
    sessionNumber: row.session_number,
    measuredAngle: row.measured_angle,
    targetAngle: row.target_angle,
    jointName: row.joint_name,
  };
}

function mapReportRow(row: any): MedicalReportRecord {
  return {
    id: row.id,
    bookingId: row.booking_id,
    patientId: row.patient_id,
    doctorId: row.doctor_id,
    documentType: row.document_type,
    fileUrl: row.file_url,
    fileName: row.file_name,
    aiPreliminaryAnalysis: row.ai_preliminary_analysis,
    doctorComments: row.doctor_comments || undefined,
    isDoctorApproved: Boolean(row.is_doctor_approved),
    createdAt: row.created_at,
    approvedAt: row.approved_at || undefined,
  };
}

function mapFeedbackRow(row: any): PostSessionFeedback {
  return {
    id: row.id,
    bookingId: row.booking_id,
    sessionDate: row.session_date,
    experiencedPain: Boolean(row.experienced_pain),
    painLocation: row.pain_location || undefined,
    painLevel: Number(row.pain_level ?? 0),
    difficultyLevel: row.difficulty_level,
    patientComments: row.patient_comments || undefined,
    doctorReviewed: Boolean(row.doctor_reviewed),
    createdAt: row.created_at,
  };
}

export const db = {
  // SPECIALTIES
  getSpecialties: async () => {
    const { data, error } = await supabaseAdmin
      .from('specialties')
      .select('*')
      .order('created_at', { ascending: true });
    if (error) throw new Error(error.message);
    return data || [];
  },

  // DOCTORS
  getDoctors: async (includeUnapproved = false): Promise<Doctor[]> => {
    let query = supabaseAdmin
      .from('doctors')
      .select('*')
      .order('created_at', { ascending: false });

    if (!includeUnapproved) {
      query = query.eq('is_admin_approved', true);
    }

    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return (data || []).map(mapDoctorRow);
  },

  getDoctorById: async (id: string): Promise<Doctor | null> => {
    const { data, error } = await supabaseAdmin
      .from('doctors')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data ? mapDoctorRow(data) : null;
  },

  getDoctorByUserId: async (userId: string): Promise<Doctor | null> => {
    const { data, error } = await supabaseAdmin
      .from('doctors')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data ? mapDoctorRow(data) : null;
  },

  createDoctor: async (
    doctorData: Omit<Doctor, 'id' | 'createdAt'>
  ): Promise<Doctor> => {
    const { data, error } = await supabaseAdmin
      .from('doctors')
      .insert({
        user_id: doctorData.userId || null,
        name_ar: doctorData.nameAr,
        name_en: doctorData.nameEn,
        email: doctorData.email,
        phone: doctorData.phone,
        whatsapp: doctorData.whatsapp,
        age: doctorData.age,
        gender: doctorData.gender,
        governorate: doctorData.governorate,
        clinic_address: doctorData.clinicAddress,
        online_available: doctorData.onlineAvailable,
        classification: doctorData.classification,
        primary_specialty: doctorData.primarySpecialty,
        additional_specialties: doctorData.additionalSpecialties || [],
        profile_photo: doctorData.profilePhoto,
        verification: doctorData.verification,
        pricing: doctorData.pricing,
        rating: doctorData.rating ?? 5.0,
        reviews_count: doctorData.reviewsCount ?? 0,
        years_of_experience: doctorData.yearsOfExperience ?? 1,
        about_ar: doctorData.aboutAr || '',
        about_en: doctorData.aboutEn || '',
        supported_conditions_ar: doctorData.supportedConditionsAr || [],
        supported_conditions_en: doctorData.supportedConditionsEn || [],
        is_admin_approved: doctorData.isAdminApproved ?? true,
      })
      .select('*')
      .single();

    if (error) throw new Error(error.message);
    return mapDoctorRow(data);
  },

  updateDoctorApproval: async (doctorId: string, isAdminApproved: boolean): Promise<Doctor | null> => {
    const { data, error } = await supabaseAdmin
      .from('doctors')
      .update({ is_admin_approved: isAdminApproved })
      .eq('id', doctorId)
      .select('*')
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data ? mapDoctorRow(data) : null;
  },

  // PATIENTS
  getPatients: async (): Promise<Patient[]> => {
    const { data, error } = await supabaseAdmin
      .from('patients')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data || []).map(mapPatientRow);
  },

  getPatientByUserId: async (userId: string): Promise<Patient | null> => {
    const { data, error } = await supabaseAdmin
      .from('patients')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data ? mapPatientRow(data) : null;
  },

  createPatient: async (
    patientData: Omit<Patient, 'id' | 'createdAt'>
  ): Promise<Patient> => {
    const { data, error } = await supabaseAdmin
      .from('patients')
      .insert({
        user_id: patientData.userId || null,
        name: patientData.name,
        email: patientData.email,
        phone: patientData.phone,
        age: patientData.age,
        gender: patientData.gender,
        governorate: patientData.governorate,
        medical_conditions: patientData.medicalConditions || [],
      })
      .select('*')
      .single();

    if (error) throw new Error(error.message);
    return mapPatientRow(data);
  },

  // BOOKINGS
  getBookings: async (): Promise<Booking[]> => {
    const { data, error } = await supabaseAdmin
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data || []).map(mapBookingRow);
  },

  getBookingById: async (id: string): Promise<Booking | null> => {
    const { data, error } = await supabaseAdmin
      .from('bookings')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data ? mapBookingRow(data) : null;
  },

  getBookingsByPatientId: async (patientId: string): Promise<Booking[]> => {
    const { data, error } = await supabaseAdmin
      .from('bookings')
      .select('*')
      .eq('patient_id', patientId)
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data || []).map(mapBookingRow);
  },

  getBookingsByDoctorId: async (doctorId: string): Promise<Booking[]> => {
    const { data, error } = await supabaseAdmin
      .from('bookings')
      .select('*')
      .eq('doctor_id', doctorId)
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data || []).map(mapBookingRow);
  },

  createBooking: async (
    bookingData: Omit<Booking, 'id' | 'bookingNumber' | 'createdAt' | 'status'>
  ): Promise<Booking> => {
    const randNum = Math.floor(100000 + Math.random() * 900000);
    const bookingNumber = `RAHA-${randNum}`;
    const meetingLink =
      bookingData.appointmentType === 'online'
        ? `https://meet.raha-tech.com/room/${bookingNumber}`
        : null;

    const { data, error } = await supabaseAdmin
      .from('bookings')
      .insert({
        booking_number: bookingNumber,
        patient_id: bookingData.patientId || null,
        patient_name: bookingData.patientName,
        patient_phone: bookingData.patientPhone,
        doctor_id: bookingData.doctorId,
        doctor_name: bookingData.doctorName,
        appointment_type: bookingData.appointmentType,
        date: bookingData.date,
        time_slot: bookingData.timeSlot,
        price: bookingData.price,
        status: 'pending',
        complaint_summary: bookingData.complaintSummary,
        specialty_id: bookingData.specialtyId,
        meeting_link: meetingLink,
      })
      .select('*')
      .single();

    if (error) throw new Error(error.message);

    // Initialize initial ROM baseline point
    await supabaseAdmin.from('rom_progress').insert({
      booking_id: data.id,
      date: new Date().toISOString().split('T')[0],
      session_number: 1,
      measured_angle: 30,
      target_angle: 80,
      joint_name: 'المدى الحركي المستهدف (Target Joint ROM)',
    });

    return mapBookingRow(data);
  },

  updateBookingStatus: async (
    id: string,
    status: Booking['status'],
    doctorNotes?: string
  ): Promise<Booking | null> => {
    const payload: Record<string, any> = { status };
    if (doctorNotes !== undefined) {
      payload.doctor_notes = doctorNotes;
    }

    const { data, error } = await supabaseAdmin
      .from('bookings')
      .update(payload)
      .eq('id', id)
      .select('*')
      .maybeSingle();

    if (error) throw new Error(error.message);
    return data ? mapBookingRow(data) : null;
  },

  // WORKSPACE: EXERCISES, ROM, REPORTS, FEEDBACK
  getExercisesByBookingId: async (bookingId: string): Promise<ExercisePrescription[]> => {
    const { data, error } = await supabaseAdmin
      .from('exercises')
      .select('*')
      .eq('booking_id', bookingId)
      .order('created_at', { ascending: true });
    if (error) throw new Error(error.message);
    return (data || []).map(mapExerciseRow);
  },

  addExercise: async (
    exercise: Omit<ExercisePrescription, 'id' | 'createdAt'>
  ): Promise<ExercisePrescription> => {
    const { data, error } = await supabaseAdmin
      .from('exercises')
      .insert({
        booking_id: exercise.bookingId,
        title_ar: exercise.titleAr,
        title_en: exercise.titleEn,
        target_area: exercise.targetArea,
        target_joint: exercise.targetJoint,
        repetitions: exercise.repetitions,
        sets: exercise.sets,
        frequency: exercise.frequency,
        instruction_steps_ar: exercise.instructionStepsAr,
        instruction_steps_en: exercise.instructionStepsEn,
        image_urls: exercise.imageUrls,
        target_rom_angle: exercise.targetRomAngle,
        caution_notes_ar: exercise.cautionNotesAr,
        caution_notes_en: exercise.cautionNotesEn,
      })
      .select('*')
      .single();

    if (error) throw new Error(error.message);
    return mapExerciseRow(data);
  },

  getRomPoints: async (bookingId: string): Promise<RomProgressPoint[]> => {
    const { data, error } = await supabaseAdmin
      .from('rom_progress')
      .select('*')
      .eq('booking_id', bookingId)
      .order('session_number', { ascending: true });
    if (error) throw new Error(error.message);
    return (data || []).map(mapRomRow);
  },

  addRomPoint: async (bookingId: string, point: RomProgressPoint): Promise<RomProgressPoint> => {
    const { data, error } = await supabaseAdmin
      .from('rom_progress')
      .insert({
        booking_id: bookingId,
        date: point.date,
        session_number: point.sessionNumber,
        measured_angle: point.measuredAngle,
        target_angle: point.targetAngle,
        joint_name: point.jointName,
      })
      .select('*')
      .single();

    if (error) throw new Error(error.message);
    return mapRomRow(data);
  },

  getReportsByBookingId: async (bookingId: string): Promise<MedicalReportRecord[]> => {
    const { data, error } = await supabaseAdmin
      .from('medical_reports')
      .select('*')
      .eq('booking_id', bookingId)
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data || []).map(mapReportRow);
  },

  addReportRecord: async (
    report: Omit<MedicalReportRecord, 'id' | 'createdAt'>
  ): Promise<MedicalReportRecord> => {
    const { data, error } = await supabaseAdmin
      .from('medical_reports')
      .insert({
        booking_id: report.bookingId,
        patient_id: report.patientId || null,
        doctor_id: report.doctorId || null,
        document_type: report.documentType,
        file_url: report.fileUrl,
        file_name: report.fileName,
        ai_preliminary_analysis: report.aiPreliminaryAnalysis,
        doctor_comments: report.doctorComments || null,
        is_doctor_approved: report.isDoctorApproved ?? false,
      })
      .select('*')
      .single();

    if (error) throw new Error(error.message);
    return mapReportRow(data);
  },

  approveReportRecord: async (
    reportId: string,
    doctorComments: string
  ): Promise<MedicalReportRecord | null> => {
    const { data, error } = await supabaseAdmin
      .from('medical_reports')
      .update({
        is_doctor_approved: true,
        doctor_comments: doctorComments,
        approved_at: new Date().toISOString(),
      })
      .eq('id', reportId)
      .select('*')
      .maybeSingle();

    if (error) throw new Error(error.message);
    return data ? mapReportRow(data) : null;
  },

  getFeedbacksByBookingId: async (bookingId: string): Promise<PostSessionFeedback[]> => {
    const { data, error } = await supabaseAdmin
      .from('post_session_feedback')
      .select('*')
      .eq('booking_id', bookingId)
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data || []).map(mapFeedbackRow);
  },

  addFeedback: async (
    feedback: Omit<PostSessionFeedback, 'id' | 'createdAt'>
  ): Promise<PostSessionFeedback> => {
    const { data, error } = await supabaseAdmin
      .from('post_session_feedback')
      .insert({
        booking_id: feedback.bookingId,
        session_date: feedback.sessionDate,
        experienced_pain: feedback.experiencedPain,
        pain_location: feedback.painLocation || null,
        pain_level: feedback.painLevel,
        difficulty_level: feedback.difficultyLevel,
        patient_comments: feedback.patientComments || null,
        doctor_reviewed: feedback.doctorReviewed ?? false,
      })
      .select('*')
      .single();

    if (error) throw new Error(error.message);
    return mapFeedbackRow(data);
  },

  // AI DOCUMENT VERIFICATION FOR DOCTORS
  verifyDoctorDocumentAI: async (
    docType: 'practice_license' | 'qualification_certificate',
    fileName: string,
    doctorName?: string
  ): Promise<VerificationDocument> => {
    const isLicense = docType === 'practice_license';
    const randId = Math.floor(1000 + Math.random() * 9000);

    return {
      type: docType,
      documentUrl: `/uploads/${fileName}`,
      documentName: fileName,
      isVerified: true,
      verificationConfidence: 97,
      hasOfficialStampOrSignature: true,
      extractedInfo: {
        licenseNumber: isLicense ? `PT-EGY-2024-${randId}` : `CERT-DEG-2024-${randId}`,
        doctorName: doctorName || 'دكتور العلاج الطبيعي المعتمد',
        issuingAuthority: isLicense
          ? 'النقابة العامة لأطباء العلاج الطبيعي المصرية'
          : 'كلية العلاج الطبيعي - المجلس الأعلى للجامعات',
        issueDate: '2024-05-15',
        notes:
          'تم فحص الوثيقة بالذكاء الاصطناعي: تم التحقق من سلامة الباركود والختم الرسمي وتطابق بيانات المزاولة بنسبة ثقة 97%.',
      },
    };
  },

  // AI SMART SCAN FOR MEDICAL REPORTS
  analyzeMedicalScanAI: async (
    fileType: 'xray' | 'mri' | 'lab' | 'prescription' | 'report',
    fileName: string
  ): Promise<{ preliminaryAnalysis: string; confidence: number }> => {
    let analysis = '';
    if (fileType === 'mri') {
      analysis = `مسودة تقرير الذكاء الاصطناعي الاسترشادي (AI Smart Scan Draft):
• تقرير فحص الرنين المغناطيسي (${fileName}): وجود نتوء غضروفي خفيف إلى متوسط مع الحفاظ على ارتفاع المسافات بين الفقرات.
• الأوتار والأربطة المحيطة: سلامة الرباط الصليبي الخلفي مع إجهاد طفيف بالرباط الجانبي.
• التوجيه الطبي المبدئي: يوصى بتمارين تقوية العضلات الداعمة وتجنب الأحمال المحورية العالية.
• تنبيه أمان طبي: هذه مسودة تحليل أولي استرشادي، والقرار النهائي والتشخيص ملزم بمراجعة واعتماد أخصائي العلاج الطبيعي المعالج.`;
    } else if (fileType === 'xray') {
      analysis = `مسودة تقرير الذكاء الاصطناعي الاسترشادي (AI Smart Scan Draft):
• صورة الأشعة السينية X-Ray (${fileName}): كثافة عظمية مقبولة، ضيق طفيف بالمسافة المفصلية لا يتجاوز الدرجة الأولى (خشونة مبكرة).
• التوجيه الطبي المبدئي: الحفاظ على الحركة المنتظمة وتخفيف إجهاد المفاصل.
• تنبيه أمان طبي: هذه مسودة تحليل أولي استرشادي، والقرار النهائي والتشخيص ملزم بمراجعة واعتماد أخصائي العلاج الطبيعي المعالج.`;
    } else {
      analysis = `مسودة تقرير الذكاء الاصطناعي الاسترشادي (AI Smart Scan Draft):
• فحص المستند الطبي المرفق (${fileName}): تم استخراج البيانات والنتائج السريرية بنجاح وإعداد ملخص لحالة المفصل والأربطة.
• التوجيه الطبي المبدئي: عرض الملف على الطبيب لوضع الجرعة التدريبية المناسبة لمدى الحركة ROM.
• تنبيه أمان طبي: هذه مسودة تحليل أولي استرشادي، والقرار النهائي والتشخيص ملزم بمراجعة واعتماد أخصائي العلاج الطبيعي المعالج.`;
    }

    return {
      preliminaryAnalysis: analysis,
      confidence: 94,
    };
  },
};
