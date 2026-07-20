import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";
import { getServerSession } from "next-auth"; 
import { authOptions } from "@/app/api/auth/[...nextauth]/route"; 
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user) {
      return NextResponse.json({ message: "Sesi habis, silakan login ulang!" }, { status: 401 });
    }

    const userId = session.user.id; 

    const formData = await request.formData();
    const file = formData.get("bukti_pembayaran") as File;

    if (!file) {
      return NextResponse.json({ message: "File bukti pembayaran tidak ditemukan!" }, { status: 400 });
    }

    const uploadDir = path.join(process.cwd(), "public/uploads/payments");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const fileExtension = file.name.split(".").pop();
    const fileName = `pay_${userId}_${Date.now()}.${fileExtension}`;
    const filePath = path.join(uploadDir, fileName);

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    fs.writeFileSync(filePath, buffer);

    const query = `
      INSERT INTO pembayaran (user_id, bukti_pembayaran) 
      VALUES (?, ?)
      ON DUPLICATE KEY UPDATE 
        bukti_pembayaran = VALUES(bukti_pembayaran)
    `;
    await db.execute(query, [userId, fileName]);

    return NextResponse.json({ 
      message: "Bukti pembayaran berhasil diperbarui!",
      fileName: fileName 
    });
    
  } catch (error: any) {
    console.error("Upload Error:", error);
    return NextResponse.json({ message: "Server Error: " + error.message }, { status: 500 });
  }
}