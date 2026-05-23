import { FC, useMemo } from "react";
import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { User } from "../../types/user";
import { Role } from "../../types/role";

interface UsersByRoleProps {
  users: User[];
  roles: Role[];
}

const UsersByRole: FC<UsersByRoleProps> = ({ users, roles }) => {
  const { categories, data } = useMemo(() => {
    const counts = new Map<string, number>();
    roles.forEach((r) => counts.set(r.id, 0));
    users.forEach((u) => {
      counts.set(u.role_id, (counts.get(u.role_id) ?? 0) + 1);
    });
    return {
      categories: roles.map((r) => r.role_name),
      data: roles.map((r) => counts.get(r.id) ?? 0),
    };
  }, [users, roles]);

  const options: ApexOptions = {
    colors: ["#d97a26"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "bar",
      height: 300,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 5,
        borderRadiusApplication: "end",
        barHeight: "55%",
      },
    },
    dataLabels: { enabled: false },
    grid: {
      xaxis: { lines: { show: true } },
      yaxis: { lines: { show: false } },
    },
    xaxis: {
      categories,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: { colors: "#667085", fontFamily: "Outfit, sans-serif" },
      },
    },
    yaxis: {
      labels: {
        style: { colors: "#667085", fontFamily: "Outfit, sans-serif" },
      },
    },
    tooltip: {
      theme: "light",
      y: {
        formatter: (val: number) => `${val} user${val === 1 ? "" : "s"}`,
      },
    },
  };

  const series = [{ name: "Users", data }];

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 pb-3 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Users by Role
        </h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Number of users assigned to each role.
        </p>
      </div>

      <div className="mt-2 max-w-full overflow-x-auto custom-scrollbar">
        <Chart options={options} series={series} type="bar" height={300} />
      </div>
    </div>
  );
};

export default UsersByRole;
