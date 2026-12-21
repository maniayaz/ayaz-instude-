"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, GraduationCap, ShieldCheck, UserRound, UsersRound } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const roles = [
    { name: "Admin", icon: ShieldCheck, text: "Academy management and full reports", path: "/login/admin" },
    { name: "Teacher", icon: UsersRound, text: "Courses, students and attendance", path: "/login/teacher" },
    { name: "Student", icon: UserRound, text: "Courses, attendance and fee details", path: "/login/student" },
  ];

  return (
    <main className="role-login-page">
      <div className="role-login-brand">
        <div className="brand login-brand-mark"><div className="brand-mark"><GraduationCap size={26} /></div><div><strong>AYAZ</strong><span>INSTITUTE</span></div></div>
      </div>
      <section className="role-login-content">
        <button className="role-login-back" onClick={() => router.push("/site")}><ArrowLeft size={17} /> Back to Public Site</button>
        <div className="role-login-heading"><p>AYAZ INSTITUTE</p><h1>Choose your login</h1><span>Select your role to continue</span></div>
        <button className="public-site-link" onClick={() => router.push("/site")}>Visit Public Website <span>→</span></button>
        <div className="role-login-options">
          {roles.map(({ name, icon: Icon, text, path }) => (
            <button key={name} onClick={() => router.push(path)}>
              <div className="role-login-icon"><Icon size={24} /></div>
              <div><strong>{name} Login</strong><span>{text}</span></div>
              <b>→</b>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
