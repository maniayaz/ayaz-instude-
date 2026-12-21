"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, GraduationCap, LockKeyhole, Mail, ShieldCheck, UserRound, UsersRound } from "lucide-react";

export default function RoleLoginClient({ role }: { role: string }) {
  const roleName = role === "admin" ? "Admin" : role === "teacher" ? "Teacher" : "Student";
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const Icon = roleName === "Admin" ? ShieldCheck : roleName === "Teacher" ? UsersRound : UserRound;

  function login(event: FormEvent) {
    event.preventDefault();
    router.push(`/dashboard/${role}`);
  }

  return (
    <main className="login-page">
      <section className="login-brand">
        <div className="login-brand-overlay" />
        <div className="login-brand-content">
          <button className="back-login" onClick={() => router.push("/login")}><ArrowLeft size={17} /> All logins</button>
          <div className="brand login-brand-mark"><div className="brand-mark"><GraduationCap size={26} /></div><div><strong>AYAZ</strong><span>INSTITUTE</span></div></div>
          <div className="login-quote"><p>{roleName} Portal<br />Made Simple.</p><span>Secure access for authorized {roleName.toLowerCase()}s at Ayaz Institute.</span></div>
        </div>
      </section>
      <section className="login-form-side">
        <form className="login-card" onSubmit={login}>
          <div className="role-login-badge"><Icon size={22} /></div>
          <div className="login-heading"><h1>{roleName} Login</h1><p>Sign in to your {roleName.toLowerCase()} dashboard</p></div>
          <label>Email address<div className="field"><Mail size={17} /><input required type="email" defaultValue={`${role}@ayazinstitute.edu`} placeholder={`${role}@ayazinstitute.edu`} /></div></label>
          <label>Password<div className="field"><LockKeyhole size={17} /><input required type={showPassword ? "text" : "password"} defaultValue="Ayaz@2026" placeholder="Enter your password" /><button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
          <div className="login-options"><label><input type="checkbox" /> Remember me</label><button type="button">Forgot password?</button></div>
          <button className="login-submit" type="submit">Sign in as {roleName}</button>
          {roleName === "Student" && <p className="signup-copy">New student? <button type="button">Create an account</button></p>}
        </form>
      </section>
    </main>
  );
}
