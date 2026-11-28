import StudentProfile from "./StudentProfile";
import { DEMO, demoStudentRows } from "../../lib/demo.js";

/** The static demo pre-renders its invented students; real builds render on request. */
export function generateStaticParams() {
  return DEMO ? demoStudentRows().map((row) => ({ usn: row.usn })) : [];
}

export default async function StudentProfilePage({ params }: { params: Promise<{ usn: string }> }) {
  const { usn } = await params;
  return <StudentProfile usn={decodeURIComponent(usn).toUpperCase()} />;
}
