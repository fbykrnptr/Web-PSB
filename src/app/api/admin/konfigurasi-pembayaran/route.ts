import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const [rows]: any = await db.execute(
      "SELECT nama_bank, nomor_rekening, atas_nama, nominal_pendaftaran FROM konfigurasi_pembayaran WHERE id = 1"
    );

    if (rows.length === 0) {
      return NextResponse.json({ nama_bank: "", nomor_rekening: "", atas_nama: "", nominal_pendaftaran: "" });
    }

    return NextResponse.json(rows[0]);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { nama_bank, nomor_rekening, atas_nama, nominal_pendaftaran } = body;

    const query = `
      INSERT INTO konfigurasi_pembayaran (id, nama_bank, nomor_rekening, atas_nama, nominal_pendaftaran)
      VALUES (1, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        nama_bank = VALUES(nama_bank),
        nomor_rekening = VALUES(nomor_rekening),
        atas_nama = VALUES(atas_nama),
        nominal_pendaftaran = VALUES(nominal_pendaftaran)
    `;

    await db.execute(query, [nama_bank, nomor_rekening, atas_nama, nominal_pendaftaran]);

    return NextResponse.json({ message: "Konfigurasi berhasil diperbarui" });
  } catch (error: any) {
    console.error("Error updating config:", error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}