import { Outlet } from "react-router";
import AdminNavigation from "@/components/organisms/AdminNavigation.tsx";
import PartnerNavigation from "@/components/organisms/PartnerNavigation.tsx";
import MemberNavigation from "@/components/organisms/MemberNavigation.tsx";
import Layout from "@/layouts/Layout.tsx";

const DashboardLayout = () => {
  return (
    <>
      <AdminNavigation />
      {/*<PartnerNavigation />*/}
      {/*<MemberNavigation />*/}
      <Layout>
        <Outlet />
      </Layout>
    </>
  );
};

export default DashboardLayout;
