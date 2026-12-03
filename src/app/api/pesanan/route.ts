import { NextRequest, NextResponse } from 'next/server';
import { pesananFormSchema } from '@/lib/validations';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 1. Validasi Zod & Honeypot spam check
    const validationResult = pesananFormSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Data formulir tidak valid',
          errors: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // Honeypot check: jika diisi bot, tolak tanpa proses
    if (data.hp_field && data.hp_field.length > 0) {
      return NextResponse.json(
        { success: false, message: 'Permintaan tidak sah' },
        { status: 400 }
      );
    }

    // Dapatkan IP klien
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0] ||
      request.headers.get('x-real-ip') ||
      'unknown';

    // 2. Simpan ke Supabase jika kredensial tersedia
    const supabase = await createClient();
    const { data: insertedData, error: dbError } = await supabase
      .from('pesanan')
      .insert([
        {
          nama_pemesan: data.nama_pemesan,
          nomor_wa: data.nomor_wa,
          jenis_layanan: data.jenis_layanan,
          lokasi_jemput: data.lokasi_jemput,
          lat_jemput: data.lat_jemput ?? null,
          lng_jemput: data.lng_jemput ?? null,
          lokasi_tujuan: data.lokasi_tujuan,
          is_luar_jaksel: data.is_luar_jaksel,
          catatan: data.catatan ?? null,
          status: 'menunggu_konfirmasi',
          ip_address: ip,
        },
      ])
      .select()
      .single();

    if (dbError) {
      // Jika Supabase belum dikonfigurasi oleh user, jangan gagalkan WhatsApp flow
      console.warn('Supabase insert note/warning:', dbError.message);
      return NextResponse.json({
        success: true,
        message: 'Pesanan dicatat (mode lokal/fallback)',
        data: {
          ...data,
          status: 'menunggu_konfirmasi',
          created_at: new Date().toISOString(),
        },
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Pesanan berhasil disimpan',
      data: insertedData,
    });
  } catch (error) {
    console.error('Error handling pesanan API:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Terjadi kesalahan pada server saat memproses pesanan',
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('pesanan')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      return NextResponse.json(
        { success: false, message: error.message, data: [] },
        { status: 200 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching pesanan:', error);
    return NextResponse.json(
      { success: false, message: 'Gagal mengambil data pesanan', data: [] },
      { status: 500 }
    );
  }
}
