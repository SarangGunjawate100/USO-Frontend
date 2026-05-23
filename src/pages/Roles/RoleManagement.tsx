import { useEffect, useMemo, useState } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import Button from "../../components/ui/button/Button";
import { CloseIcon, PlusIcon } from "../../icons";
import RoleTable from "../../components/roles/RoleTable";
import RoleFormModal from "../../components/roles/RoleFormModal";
import ConfirmDeleteModal from "../../components/common/ConfirmDeleteModal";
import Pagination from "../../components/common/Pagination";
import { Role, RoleFormValues, RoleModalMode } from "../../types/role";
import { seededRoles } from "../../data/seed";

const generateId = () =>
  `role-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export default function RoleManagement() {
  const [roles, setRoles] = useState<Role[]>(seededRoles);
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<RoleModalMode>("add");
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [roleToDelete, setRoleToDelete] = useState<Role | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const filteredRoles = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return roles;
    return roles.filter((r) => r.role_name.toLowerCase().includes(term));
  }, [roles, search]);

  const totalItems = filteredRoles.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  // Clamp current page when filtering/deleting reduces total pages.
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  // Reset to first page when the search term changes.
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const paginatedRoles = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredRoles.slice(start, start + pageSize);
  }, [filteredRoles, currentPage, pageSize]);

  const openAddModal = () => {
    setFormMode("add");
    setSelectedRole(null);
    setIsFormOpen(true);
  };

  const openEditModal = (role: Role) => {
    setFormMode("edit");
    setSelectedRole(role);
    setIsFormOpen(true);
  };

  const closeFormModal = () => {
    if (isSubmitting) return;
    setIsFormOpen(false);
    setSelectedRole(null);
  };

  const openDeleteModal = (role: Role) => {
    setRoleToDelete(role);
    setIsDeleteOpen(true);
  };

  const closeDeleteModal = () => {
    if (isDeleting) return;
    setIsDeleteOpen(false);
    setRoleToDelete(null);
  };

  const handleFormSubmit = (values: RoleFormValues) => {
    setIsSubmitting(true);
    // Simulate brief loading state for UX feedback (local-only, no API)
    window.setTimeout(() => {
      if (formMode === "edit" && selectedRole) {
        setRoles((prev) =>
          prev.map((r) =>
            r.id === selectedRole.id ? { ...r, role_name: values.role_name } : r
          )
        );
      } else {
        setRoles((prev) => [
          ...prev,
          { id: generateId(), role_name: values.role_name },
        ]);
      }
      setIsSubmitting(false);
      setIsFormOpen(false);
      setSelectedRole(null);
    }, 350);
  };

  const handleConfirmDelete = () => {
    if (!roleToDelete) return;
    setIsDeleting(true);
    window.setTimeout(() => {
      setRoles((prev) => prev.filter((r) => r.id !== roleToDelete.id));
      setIsDeleting(false);
      setIsDeleteOpen(false);
      setRoleToDelete(null);
    }, 350);
  };

  return (
    <>
      <PageMeta
        title="Role Management | USO Warkari"
        description="Manage USO Warkari application roles - add, edit and delete roles."
      />
      <PageBreadcrumb pageTitle="Role Management" />

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
              Roles
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Manage the roles available in your application.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search roles..."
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
              Add Role
            </Button>
          </div>
        </div>

        <RoleTable
          roles={paginatedRoles}
          onEdit={openEditModal}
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

      <RoleFormModal
        isOpen={isFormOpen}
        mode={formMode}
        initialRole={selectedRole}
        isSubmitting={isSubmitting}
        onClose={closeFormModal}
        onSubmit={handleFormSubmit}
      />

      <ConfirmDeleteModal
        isOpen={isDeleteOpen}
        title="Delete Role"
        itemName={roleToDelete?.role_name}
        isLoading={isDeleting}
        onClose={closeDeleteModal}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}
