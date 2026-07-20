import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

const dbConfig = {
  host: "localhost",
  user: "root",
  password: "", 
  database: "web_psb",
};

export async function GET() {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM info_seleksi ORDER BY id ASC");
    await connection.end();
    
    return NextResponse.json(rows);
  } catch (error) {
    console.error("GET Error:", error);
    return NextResponse.json({ error: "Gagal mengambil data" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { id, deskripsi, jadwal, metode, tautan } = body;
    const connection = await mysql.createConnection(dbConfig);
    
    const query = `
      UPDATE info_seleksi 
      SET deskripsi = ?, jadwal = ?, metode = ?, tautan = ? 
      WHERE id = ?
    `;
    
    const [result] = await connection.execute(query, [deskripsi, jadwal, metode, tautan, id]);
    await connection.end();

    return NextResponse.json({ success: true, message: "Berhasil diperbarui di MySQL" });
  } catch (error) {
    console.error("POST Error:", error);
    return NextResponse.json({ success: false, message: "Gagal update database" }, { status: 500 });
  }
}