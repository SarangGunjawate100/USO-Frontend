import { useMemo } from "react";
import PageMeta from "../../components/common/PageMeta";
import DashboardMetrics from "../../components/dashboard/DashboardMetrics";
import RecentBlogs from "../../components/dashboard/RecentBlogs";
import BlogApprovalChart from "../../components/dashboard/BlogApprovalChart";
import UsersByRole from "../../components/dashboard/UsersByRole";
import {
  seededBlogs,
  seededCategories,
  seededRoles,
  seededUsers,
} from "../../data/seed";

export default function Home() {
  const pendingApprovals = useMemo(
    () => seededBlogs.filter((b) => b.approval_status === "pending").length,
    []
  );

  return (
    <>
      <PageMeta
        title="Dashboard | USO Warkari"
        description="USO Warkari admin dashboard overview with users, roles and blog metrics."
      />
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12">
          <DashboardMetrics
            totalUsers={seededUsers.length}
            totalBlogs={seededBlogs.length}
            totalRoles={seededRoles.length}
            pendingApprovals={pendingApprovals}
          />
        </div>

        <div className="col-span-12 xl:col-span-7">
          <UsersByRole users={seededUsers} roles={seededRoles} />
        </div>

        <div className="col-span-12 xl:col-span-5">
          <BlogApprovalChart blogs={seededBlogs} />
        </div>

        <div className="col-span-12">
          <RecentBlogs blogs={seededBlogs} categories={seededCategories} />
        </div>
      </div>
    </>
  );
}
