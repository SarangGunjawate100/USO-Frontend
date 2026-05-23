import { FC } from "react";
import { BoxIconLine, DocsIcon, GroupIcon, ListIcon } from "../../icons";

interface DashboardMetricsProps {
  totalUsers: number;
  totalBlogs: number;
  totalRoles: number;
  pendingApprovals: number;
}

interface MetricCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
}

const MetricCard: FC<MetricCardProps> = ({ label, value, icon }) => (
  <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
    <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
      {icon}
    </div>
    <div className="mt-5">
      <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
      <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
        {value.toLocaleString()}
      </h4>
    </div>
  </div>
);

const DashboardMetrics: FC<DashboardMetricsProps> = ({
  totalUsers,
  totalBlogs,
  totalRoles,
  pendingApprovals,
}) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
      <MetricCard
        label="Total Users"
        value={totalUsers}
        icon={<GroupIcon className="text-gray-800 size-6 dark:text-white/90" />}
      />
      <MetricCard
        label="Total Blogs"
        value={totalBlogs}
        icon={<DocsIcon className="text-gray-800 size-6 dark:text-white/90" />}
      />
      <MetricCard
        label="Total Roles"
        value={totalRoles}
        icon={<ListIcon className="text-gray-800 size-6 dark:text-white/90" />}
      />
      <MetricCard
        label="Pending Approvals"
        value={pendingApprovals}
        icon={
          <BoxIconLine className="text-gray-800 size-6 dark:text-white/90" />
        }
      />
    </div>
  );
};

export default DashboardMetrics;
