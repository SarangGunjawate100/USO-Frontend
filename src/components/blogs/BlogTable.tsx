import { FC } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  CheckLineIcon,
  EyeIcon,
  PencilIcon,
  TrashBinIcon,
} from "../../icons";
import { Blog, BlogCategory } from "../../types/blog";

interface BlogTableProps {
  blogs: Blog[];
  categories: BlogCategory[];
  onView: (blog: Blog) => void;
  onEdit: (blog: Blog) => void;
  onApprove: (blog: Blog) => void;
  onDelete: (blog: Blog) => void;
}

const headerClasses =
  "px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400 whitespace-nowrap";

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

const BlogTable: FC<BlogTableProps> = ({
  blogs,
  categories,
  onView,
  onEdit,
  onApprove,
  onDelete,
}) => {
  const categoryName = (id: string) =>
    categories.find((c) => c.id === id)?.name ?? "—";

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
            <TableRow>
              <TableCell isHeader className={headerClasses}>
                Blog Title
              </TableCell>
              <TableCell isHeader className={headerClasses}>
                Category
              </TableCell>
              <TableCell isHeader className={headerClasses}>
                Author Name
              </TableCell>
              <TableCell isHeader className={headerClasses}>
                Publish Date
              </TableCell>
              <TableCell isHeader className={headerClasses}>
                Status
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-end text-theme-xs dark:text-gray-400 whitespace-nowrap"
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {blogs.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-10 text-center text-sm text-gray-500 dark:text-gray-400"
                >
                  <div className="flex flex-col items-center justify-center gap-2">
                    <span className="text-base font-medium text-gray-700 dark:text-gray-300">
                      No blogs found
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Click "Add Blog" to create your first blog.
                    </span>
                  </div>
                </td>
              </tr>
            ) : (
              blogs.map((blog) => {
                const isApproved = blog.approval_status === "approved";
                return (
                  <TableRow key={blog.id}>
                    <TableCell className="px-5 py-4 text-start text-sm text-gray-800 dark:text-white/90 max-w-xs">
                      <div className="flex items-center gap-3">
                        {blog.featured_image && (
                          <img
                            src={blog.featured_image}
                            alt={blog.blog_title}
                            className="h-10 w-14 rounded-md object-cover"
                          />
                        )}
                        <span
                          className="block truncate font-medium"
                          title={blog.blog_title}
                        >
                          {blog.blog_title}
                        </span>
                      </div>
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
                    <TableCell className="px-5 py-4 text-end whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onView(blog)}
                          aria-label={`View ${blog.blog_title}`}
                          title="View blog"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-500 dark:border-gray-700 dark:text-gray-400 dark:hover:border-brand-500 dark:hover:bg-brand-500/10 dark:hover:text-brand-400"
                        >
                          <EyeIcon className="size-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEdit(blog)}
                          aria-label={`Edit ${blog.blog_title}`}
                          title="Edit blog"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-500 dark:border-gray-700 dark:text-gray-400 dark:hover:border-brand-500 dark:hover:bg-brand-500/10 dark:hover:text-brand-400"
                        >
                          <PencilIcon className="size-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onApprove(blog)}
                          aria-label={
                            isApproved
                              ? `Revoke approval for ${blog.blog_title}`
                              : `Approve ${blog.blog_title}`
                          }
                          title={isApproved ? "Revoke approval" : "Approve blog"}
                          className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition ${
                            isApproved
                              ? "border-success-200 bg-success-50 text-success-600 hover:bg-success-100 dark:border-success-500/40 dark:bg-success-500/15 dark:text-success-400 dark:hover:bg-success-500/20"
                              : "border-gray-200 text-gray-600 hover:border-success-300 hover:bg-success-50 hover:text-success-600 dark:border-gray-700 dark:text-gray-400 dark:hover:border-success-500 dark:hover:bg-success-500/10 dark:hover:text-success-400"
                          }`}
                        >
                          <CheckLineIcon className="size-4" />
                          {isApproved ? "Approved" : "Approve"}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(blog)}
                          aria-label={`Delete ${blog.blog_title}`}
                          title="Delete blog"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-error-300 hover:bg-error-50 hover:text-error-500 dark:border-gray-700 dark:text-gray-400 dark:hover:border-error-500 dark:hover:bg-error-500/10 dark:hover:text-error-400"
                        >
                          <TrashBinIcon className="size-4" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default BlogTable;
