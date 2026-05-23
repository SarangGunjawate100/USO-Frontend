import { FC } from "react";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import { Blog, BlogCategory } from "../../types/blog";
import "../form/input/rich-text-editor.css";

interface BlogViewModalProps {
  isOpen: boolean;
  blog: Blog | null;
  categories: BlogCategory[];
  onClose: () => void;
  onEdit?: (blog: Blog) => void;
}

const formatDate = (iso: string) => {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, {
    day: "2-digit",
    month: "long",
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

const statusBadgeClasses = (status: Blog["status"]) =>
  status === "active"
    ? "bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400"
    : "bg-gray-100 text-gray-600 dark:bg-gray-700/40 dark:text-gray-400";

const BlogViewModal: FC<BlogViewModalProps> = ({
  isOpen,
  blog,
  categories,
  onClose,
  onEdit,
}) => {
  if (!blog) return null;

  const categoryName =
    categories.find((c) => c.id === blog.category_id)?.name ?? "—";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className="max-w-[820px] m-4 max-h-[90vh] overflow-y-auto p-6 lg:p-8"
    >
      <div className="mb-5 pr-12">
        <h4 className="text-xl font-semibold text-gray-800 dark:text-white/90">
          {blog.blog_title}
        </h4>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium capitalize ${approvalBadgeClasses(
              blog.approval_status
            )}`}
          >
            {blog.approval_status}
          </span>
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusBadgeClasses(
              blog.status
            )}`}
          >
            {blog.status}
          </span>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
        {blog.featured_image ? (
          <img
            src={blog.featured_image}
            alt={blog.blog_title}
            className="w-full max-h-72 object-cover"
          />
        ) : (
          <div className="flex h-40 w-full items-center justify-center text-sm text-gray-400">
            No featured image
          </div>
        )}
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
            Category
          </dt>
          <dd className="mt-1 text-sm text-gray-800 dark:text-white/90">
            {categoryName}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
            Author
          </dt>
          <dd className="mt-1 text-sm text-gray-800 dark:text-white/90">
            {blog.author_name}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
            Publish Date
          </dt>
          <dd className="mt-1 text-sm text-gray-800 dark:text-white/90">
            {formatDate(blog.publish_date)}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
            Tags
          </dt>
          <dd className="mt-1 flex flex-wrap gap-1.5">
            {blog.tags.length === 0 ? (
              <span className="text-sm text-gray-500 dark:text-gray-400">
                —
              </span>
            ) : (
              blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                >
                  {tag}
                </span>
              ))
            )}
          </dd>
        </div>
      </dl>

      <div className="mt-6">
        <h5 className="mb-1.5 text-sm font-semibold text-gray-700 dark:text-gray-300">
          Short Description
        </h5>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {blog.short_description}
        </p>
      </div>

      <div className="mt-5">
        <h5 className="mb-1.5 text-sm font-semibold text-gray-700 dark:text-gray-300">
          Blog Description
        </h5>
        <div
          className="rich-text-content text-sm leading-relaxed text-gray-700 dark:text-gray-300"
          dangerouslySetInnerHTML={{ __html: blog.blog_description }}
        />
      </div>

      <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button
          variant="outline"
          onClick={onClose}
          className="w-full sm:w-auto"
        >
          Close
        </Button>
        {onEdit && (
          <Button onClick={() => onEdit(blog)} className="w-full sm:w-auto">
            Edit Blog
          </Button>
        )}
      </div>
    </Modal>
  );
};

export default BlogViewModal;
