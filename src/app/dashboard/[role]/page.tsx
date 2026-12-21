import RoleDashboardClient from "./RoleDashboardClient";

export function generateStaticParams() {
  return [{ role: "admin" }, { role: "teacher" }, { role: "student" }];
}

export default async function RoleDashboard({ params }: { params: Promise<{ role: string }> }) {
  const { role } = await params;
  return <RoleDashboardClient role={role} />;
}
