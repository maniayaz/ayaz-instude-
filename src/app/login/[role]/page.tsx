import RoleLoginClient from "./RoleLoginClient";

export function generateStaticParams() {
  return [{ role: "admin" }, { role: "teacher" }, { role: "student" }];
}

export default async function RoleLoginPage({ params }: { params: Promise<{ role: string }> }) {
  const { role } = await params;
  return <RoleLoginClient role={role} />;
}
