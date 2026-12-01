import { ensureDatabaseSetup } from "@/db/init";
import MainClinicRedesign from "@/components/MainClinicRedesign";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Ensure database tables and initial clinic seed data are prepared
  await ensureDatabaseSetup();

  return <MainClinicRedesign />;
}
