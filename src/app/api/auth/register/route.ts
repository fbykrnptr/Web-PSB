import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

export async function POST(request: Request) {
  try {
    const { firstName, lastName, email, password } = await request.json();
    
    const connection = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "",
      database: "web_psb", 
    });

    const [existingUser]: any = await connection.execute(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (existingUser.length > 0) {
      return NextResponse.json({ message: "Email sudah terdaftar" }, { status: 400 });
    }

    await connection.execute(
      "INSERT INTO users (nama_depan, nama_belakang, email, password) VALUES (?, ?, ?, ?)",
      [firstName, lastName, email, password]
    );

    await connection.end();
    return NextResponse.json({ message: "Berhasil terdaftar" }, { status: 201 });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Terjadi kesalahan server" }, { status: 500 });
  }
}