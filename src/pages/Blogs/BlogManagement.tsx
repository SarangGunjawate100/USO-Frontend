import { useEffect, useMemo, useState } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import Button from "../../components/ui/button/Button";
import { CloseIcon, PlusIcon } from "../../icons";
import BlogTable from "../../components/blogs/BlogTable";
import BlogFormModal from "../../components/blogs/BlogFormModal";
import BlogViewModal from "../../components/blogs/BlogViewModal";
import ConfirmDeleteModal from "../../components/common/ConfirmDeleteModal";
import ConfirmActionModal from "../../components/common/ConfirmActionModal";
import Pagination from "../../components/common/Pagination";
import {
  Blog,
  BlogCategory,
  BlogFormValues,
  BlogModalMode,
} from "../../types/blog";
import { seededBlogs, seededCategories } from "../../data/seed";

const CURRENT_USER_NAME = "Musharof Chowdhury";

const generateId = () =>
  `blog-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const parseTags = (raw: string): string[] =>
  raw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

export default function BlogManagement() {
  const [blogs, setBlogs] = useState<Blog[]>(seededBlogs);
  const [categories] = useState<BlogCategory[]>(seededCategories);
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<BlogModalMode>("add");
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isViewOpen, setIsViewOpen] = useState(false);
  const [viewBlog, setViewBlog] = useState<Blog | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [blogToDelete, setBlogToDelete] = useState<Blog | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [isApproveOpen, setIsApproveOpen] = useState(false);
  const [blogToApprove, setBlogToApprove] = useState<Blog | null>(null);
  const [isApproving, setIsApproving] = useState(false);

  const filteredBlogs = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return blogs;
    return blogs.filter((b) =>
      [
        b.blog_title,
        b.author_name,
        b.short_description,
        b.tags.join(" "),
        categories.find((c) => c.id === b.category_id)?.name ?? "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [blogs, search, categories]);

  const totalItems = filteredBlogs.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const paginatedBlogs = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredBlogs.slice(start, start + pageSize);
  }, [filteredBlogs, currentPage, pageSize]);

  const openAddModal = () => {
    setFormMode("add");
    setSelectedBlog(null);
    setIsFormOpen(true);
  };

  const openEditModal = (blog: Blog) => {
    setFormMode("edit");
    setSelectedBlog(blog);
    setIsFormOpen(true);
  };

  const closeFormModal = () => {
    if (isSubmitting) return;
    setIsFormOpen(false);
    setSelectedBlog(null);
  };

  const openViewModal = (blog: Blog) => {
    setViewBlog(blog);
    setIsViewOpen(true);
  };

  const closeViewModal = () => {
    setIsViewOpen(false);
    setViewBlog(null);
  };

  const openDeleteModal = (blog: Blog) => {
    setBlogToDelete(blog);
    setIsDeleteOpen(true);
  };

  const closeDeleteModal = () => {
    if (isDeleting) return;
    setIsDeleteOpen(false);
    setBlogToDelete(null);
  };

  const openApproveModal = (blog: Blog) => {
    setBlogToApprove(blog);
    setIsApproveOpen(true);
  };

  const closeApproveModal = () => {
    if (isApproving) return;
    setIsApproveOpen(false);
    setBlogToApprove(null);
  };

  const handleConfirmApprove = () => {
    if (!blogToApprove) return;
    setIsApproving(true);
    window.setTimeout(() => {
      setBlogs((prev) =>
        prev.map((b) =>
          b.id === blogToApprove.id
            ? {
                ...b,
                approval_status:
                  b.approval_status === "approved" ? "pending" : "approved",
              }
            : b
        )
      );
      setIsApproving(false);
      setIsApproveOpen(false);
      setBlogToApprove(null);
    }, 350);
  };

  const handleFormSubmit = (values: BlogFormValues) => {
    setIsSubmitting(true);
    window.setTimeout(() => {
      if (formMode === "edit" && selectedBlog) {
        setBlogs((prev) =>
          prev.map((b) =>
            b.id === selectedBlog.id
              ? {
                  ...b,
                  blog_title: values.blog_title,
                  category_id: values.category_id,
                  short_description: values.short_description,
                  blog_description: values.blog_description,
                  tags: parseTags(values.tags),
                  publish_date: values.publish_date,
                }
              : b
          )
        );
      } else {
        setBlogs((prev) => [
          {
            id: generateId(),
            blog_title: values.blog_title,
            category_id: values.category_id,
            author_name: CURRENT_USER_NAME,
            short_description: values.short_description,
            blog_description: values.blog_description,
            tags: parseTags(values.tags),
            publish_date: values.publish_date,
            status: "active",
            approval_status: "pending",
          },
          ...prev,
        ]);
      }
      setIsSubmitting(false);
      setIsFormOpen(false);
      setSelectedBlog(null);
    }, 400);
  };

  const handleConfirmDelete = () => {
    if (!blogToDelete) return;
    setIsDeleting(true);
    window.setTimeout(() => {
      setBlogs((prev) => prev.filter((b) => b.id !== blogToDelete.id));
      setIsDeleting(false);
      setIsDeleteOpen(false);
      setBlogToDelete(null);
    }, 350);
  };

  const handleEditFromView = (blog: Blog) => {
    closeViewModal();
    openEditModal(blog);
  };

  return (
    <>
      <PageMeta
        title="Blog Management | USO Warkari"
        description="Manage USO Warkari blogs - add, edit, approve and delete blog posts."
      />
      <PageBreadcrumb pageTitle="Blog Management" />

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
              Blogs
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Manage all blog posts in your application.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search blogs..."
                className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 pr-10 text-sm shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 sm:w-64"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  title="Clear search"
                  className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-800 dark:hover:text-white"
                >
                  <CloseIcon className="size-4" />
                </button>
              )}
            </div>
            {search && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setSearch("")}
              >
                Clear Filter
              </Button>
            )}
            <Button
              size="sm"
              startIcon={<PlusIcon className="size-4" />}
              onClick={openAddModal}
            >
              Add Blog
            </Button>
          </div>
        </div>

        <BlogTable
          blogs={paginatedBlogs}
          categories={categories}
          onView={openViewModal}
          onEdit={openEditModal}
          onApprove={openApproveModal}
          onDelete={openDeleteModal}
        />

        <Pagination
          currentPage={currentPage}
          totalItems={totalItems}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
        />
      </div>

      <BlogFormModal
        isOpen={isFormOpen}
        mode={formMode}
        initialBlog={selectedBlog}
        categories={categories}
        isSubmitting={isSubmitting}
        onClose={closeFormModal}
        onSubmit={handleFormSubmit}
      />

      <BlogViewModal
        isOpen={isViewOpen}
        blog={viewBlog}
        categories={categories}
        onClose={closeViewModal}
        onEdit={handleEditFromView}
      />

      <ConfirmDeleteModal
        isOpen={isDeleteOpen}
        title="Delete Blog"
        itemName={blogToDelete?.blog_title}
        isLoading={isDeleting}
        onClose={closeDeleteModal}
        onConfirm={handleConfirmDelete}
      />

      <ConfirmActionModal
        isOpen={isApproveOpen}
        title={
          blogToApprove?.approval_status === "approved"
            ? "Revoke Approval"
            : "Approve Blog"
        }
        message={
          blogToApprove?.approval_status === "approved" ? (
            <>
              Revoke approval for{" "}
              <span className="font-medium text-gray-800 dark:text-white/90">
                "{blogToApprove?.blog_title}"
              </span>
              ? Its status will return to pending.
            </>
          ) : (
            <>
              Approve{" "}
              <span className="font-medium text-gray-800 dark:text-white/90">
                "{blogToApprove?.blog_title}"
              </span>
              ? It will be marked as approved.
            </>
          )
        }
        confirmLabel={
          blogToApprove?.approval_status === "approved"
            ? "Revoke Approval"
            : "Approve"
        }
        loadingLabel={
          blogToApprove?.approval_status === "approved"
            ? "Revoking..."
            : "Approving..."
        }
        variant={
          blogToApprove?.approval_status === "approved" ? "warning" : "success"
        }
        isLoading={isApproving}
        onClose={closeApproveModal}
        onConfirm={handleConfirmApprove}
      />
    </>
  );
}
