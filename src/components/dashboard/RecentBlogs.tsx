import { FC, useMemo } from "react";
import { Link } from "react-router";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Blog, BlogCategory } from "../../types/blog";

interface RecentBlogsProps {
  blogs: Blog[];
  categories: BlogCategory[];
  limit?: number;
}

const headerClasses =
  "px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400 whitespace-nowrap";

const approvalBadgeClasses = (status: Blog["approval_status"]) => {
  switch (status) {
    case "approved":
      return "bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400";
    case "rejected":
      return "bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-400";
    default:
      return "bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400";
  }
};

const formatDate = (iso: string) => {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const RecentBlogs: FC<RecentBlogsProps> = ({
  blogs,
  categories,
  limit = 5,
}) => {
  const recent = useMemo(() => {
    return [...blogs]
      .sort((a, b) => b.publish_date.localeCompare(a.publish_date))
      .slice(0, limit);
  }, [blogs, limit]);

  const categoryName = (id: string) =>
    categories.find((c) => c.id === id)?.name ?? "—";

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="flex items-center justify-between px-5 py-4 lg:px-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Recent Blogs
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Latest blog posts in your application.
          </p>
        </div>
        <Link
          to="/admin/blogs"
          className="inline-flex h-9 items-center justify-center rounded-lg border border-gray-200 px-3 text-xs font-medium text-gray-600 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-500 dark:border-gray-700 dark:text-gray-400 dark:hover:border-brand-500 dark:hover:bg-brand-500/10 dark:hover:text-brand-400"
        >
          View all
        </Link>
      </div>

      <div className="max-w-full overflow-x-auto border-t border-gray-100 dark:border-white/[0.05]">
        <Table>
          <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
            <TableRow>
              <TableCell isHeader className={headerClasses}>
                Title
              </TableCell>
              <TableCell isHeader className={headerClasses}>
                Category
              </TableCell>
              <TableCell isHeader className={headerClasses}>
                Author
              </TableCell>
              <TableCell isHeader className={headerClasses}>
                Publish Date
              </TableCell>
              <TableCell isHeader className={headerClasses}>
                Status
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {recent.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-10 text-center text-sm text-gray-500 dark:text-gray-400"
                >
                  No blogs yet.
                </td>
              </tr>
            ) : (
              recent.map((blog) => (
                <TableRow key={blog.id}>
                  <TableCell className="px-5 py-4 text-start text-sm font-medium text-gray-800 dark:text-white/90 max-w-xs">
                    <span className="block truncate" title={blog.blog_title}>
                      {blog.blog_title}
                    </span>
                  </TableCell>
                  <TableCell className="px-5 py-4 text-start text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {categoryName(blog.category_id)}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-start text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {blog.author_name}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-start text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {formatDate(blog.publish_date)}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-start whitespace-nowrap">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium capitalize ${approvalBadgeClasses(
                        blog.approval_status
                      )}`}
                    >
                      {blog.approval_status}
                    </span>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default RecentBlogs;
