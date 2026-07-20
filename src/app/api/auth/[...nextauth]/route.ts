import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { db } from "@/app/lib/db";
import { NextAuthOptions } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id?: string;
      name?: string | null;
      email?: string | null;
      role?: string;
    }
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const [rows]: any = await db.execute(
          "SELECT id, email, password, nama_depan, nama_belakang, role FROM users WHERE email = ?",
          [credentials.email]
        );

        const user = rows[0];

        if (user && user.password === credentials.password) {
          return { 
            id: String(user.id), 
            email: user.email,
            name: `${user.nama_depan} ${user.nama_belakang}`,
            role: user.role 
          };
        }
        return null;
      }
    }),
  ],
  callbacks: {
    async signIn({ user, account }: any) {
      if (account.provider === "google") {
        const [rows]: any = await db.execute(
          "SELECT id, role FROM users WHERE email = ?",
          [user.email]
        );

        if (rows.length > 0) {
          user.id = String(rows[0].id);
          user.role = rows[0].role;
          return true;
        } else {
          // --- PERBAIKAN DI SINI ---
          // Pecah nama dari Google
          const nameParts = user.name?.split(' ') || ["User"];
          const namaDepan = nameParts[0];
          const namaBelakang = nameParts.length > 1 ? nameParts.slice(1).join(' ') : "";

          // Sekarang 5 kolom (email, nama_depan, nama_belakang, role, password) 
          // Pas dengan 5 tanda tanya (?, ?, ?, ?, ?)
          const [result]: any = await db.execute(
            "INSERT INTO users (email, nama_depan, nama_belakang, role, password) VALUES (?, ?, ?, ?, ?)",
            [
              user.email, 
              namaDepan, 
              namaBelakang, 
              'santri', 
              'google-auth-no-password'
            ]
          );
          
          user.id = String(result.insertId);
          user.role = 'santri';
          return true;
        }
      }
      return true;
    },
  
    async jwt({ token, user }: any) {
      if (user) { 
        token.id = user.id; 
        token.role = user.role; 
      }
      return token;
    },
    async session({ session, token }: any) {
      if (session?.user) { 
        (session.user as any).id = token.id; 
        (session.user as any).role = token.role; 
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/auth/sign-in",
  },
  debug: process.env.NODE_ENV === "development",
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };