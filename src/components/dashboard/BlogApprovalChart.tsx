import { FC, useMemo } from "react";
import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { Blog } from "../../types/blog";

interface BlogApprovalChartProps {
  blogs: Blog[];
}

const STATUS_ORDER: Blog["approval_status"][] = [
  "approved",
  "pending",
  "rejected",
];

const STATUS_COLORS: Record<Blog["approval_status"], string> = {
  approved: "#12B76A",
  pending: "#F79009",
  rejected: "#F04438",
};

const STATUS_LABELS: Record<Blog["approval_status"], string> = {
  approved: "Approved",
  pending: "Pending",
  rejected: "Rejected",
};

const BlogApprovalChart: FC<BlogApprovalChartProps> = ({ blogs }) => {
  const { series, total } = useMemo(() => {
    const counts: Record<Blog["approval_status"], number> = {
      approved: 0,
      pending: 0,
      rejected: 0,
    };
    blogs.forEach((b) => {
      counts[b.approval_status] += 1;
    });
    return {
      series: STATUS_ORDER.map((s) => counts[s]),
      total: blogs.length,
    };
  }, [blogs]);

  const options: ApexOptions = {
    chart: {
      type: "donut",
      fontFamily: "Outfit, sans-serif",
    },
    labels: STATUS_ORDER.map((s) => STATUS_LABELS[s]),
    colors: STATUS_ORDER.map((s) => STATUS_COLORS[s]),
    legend: {
      position: "bottom",
      fontFamily: "Outfit, sans-serif",
      labels: {
        colors: "#667085",
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      width: 0,
    },
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: true,
            name: {
              show: true,
              fontSize: "13px",
              color: "#667085",
            },
            value: {
              show: true,
              fontSize: "22px",
              fontWeight: 600,
              color: "#101828",
            },
            total: {
              show: true,
              label: "Total Blogs",
              fontSize: "13px",
              color: "#667085",
              formatter: () => `${total}`,
            },
          },
        },
      },
    },
    tooltip: {
      theme: "light",
      y: {
        formatter: (val: number) => `${val} blog${val === 1 ? "" : "s"}`,
      },
    },
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 pb-3 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Blog Approval Status
        </h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Distribution of blog posts by approval status.
        </p>
      </div>

      <div className="mt-2 flex justify-center">
        <Chart options={options} series={series} type="donut" height={300} />
      </div>
    </div>
  );
};

export default BlogApprovalChart;
