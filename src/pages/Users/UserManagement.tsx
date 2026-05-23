import { useEffect, useMemo, useState } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import Button from "../../components/ui/button/Button";
import { CloseIcon, PlusIcon } from "../../icons";
import UserTable from "../../components/users/UserTable";
import UserFormModal from "../../components/users/UserFormModal";
import ConfirmDeleteModal from "../../components/common/ConfirmDeleteModal";
import Pagination from "../../components/common/Pagination";
import { User, UserFormValues, UserModalMode } from "../../types/user";
import { Role } from "../../types/role";
import { seededRoles, seededUsers } from "../../data/seed";

const generateId = () =>
  `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>(seededUsers);
  // Roles list is static here — in a real app this would come from the role module/state.
  const [roles] = useState<Role[]>(seededRoles);
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<UserModalMode>("add");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const filteredUsers = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return users;
    return users.filter((u) =>
      [
        u.first_name,
        u.last_name,
        u.email,
        u.mobile_no,
        u.address,
        roles.find((r) => r.id === u.role_id)?.role_name ?? "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [users, search, roles]);

  const totalItems = filteredUsers.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  // Clamp current page when filtering/deleting reduces total pages.
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  // Reset to first page when the search term changes.
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredUsers.slice(start, start + pageSize);
  }, [filteredUsers, currentPage, pageSize]);

  const openAddModal = () => {
    setFormMode("add");
    setSelectedUser(null);
    setIsFormOpen(true);
  };

  const openEditModal = (user: User) => {
    setFormMode("edit");
    setSelectedUser(user);
    setIsFormOpen(true);
  };

  const closeFormModal = () => {
    if (isSubmitting) return;
    setIsFormOpen(false);
    setSelectedUser(null);
  };

  const openDeleteModal = (user: User) => {
    setUserToDelete(user);
    setIsDeleteOpen(true);
  };

  const closeDeleteModal = () => {
    if (isDeleting) return;
    setIsDeleteOpen(false);
    setUserToDelete(null);
  };

  const handleFormSubmit = (values: UserFormValues) => {
    setIsSubmitting(true);
    // Brief simulated delay so the loading button state is visible.
    window.setTimeout(() => {
      if (formMode === "edit" && selectedUser) {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === selectedUser.id
              ? {
                  ...u,
                  first_name: values.first_name,
                  last_name: values.last_name,
                  email: values.email,
                  mobile_no: values.mobile_no,
                  role_id: values.role_id,
                  gender: values.gender as User["gender"],
                  address: values.address,
                }
              : u
          )
        );
      } else {
        setUsers((prev) => [
          ...prev,
          {
            id: generateId(),
            first_name: values.first_name,
            last_name: values.last_name,
            email: values.email,
            mobile_no: values.mobile_no,
            role_id: values.role_id,
            gender: values.gender as User["gender"],
            address: values.address,
          },
        ]);
      }
      setIsSubmitting(false);
      setIsFormOpen(false);
      setSelectedUser(null);
    }, 400);
  };

  const handleConfirmDelete = () => {
    if (!userToDelete) return;
    setIsDeleting(true);
    window.setTimeout(() => {
      setUsers((prev) => prev.filter((u) => u.id !== userToDelete.id));
      setIsDeleting(false);
      setIsDeleteOpen(false);
      setUserToDelete(null);
    }, 350);
  };

  const deleteUserName = userToDelete
    ? `${userToDelete.first_name} ${userToDelete.last_name}`
    : undefined;

  return (
    <>
      <PageMeta
        title="User Management | USO Warkari"
        description="Manage USO Warkari application users - add, edit and delete users."
      />
      <PageBreadcrumb pageTitle="User Management" />

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
              Users
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Manage all users in your application.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search users..."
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
              Add User
            </Button>
          </div>
        </div>

        <UserTable
          users={paginatedUsers}
          roles={roles}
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

      <UserFormModal
        isOpen={isFormOpen}
        mode={formMode}
        initialUser={selectedUser}
        roles={roles}
        isSubmitting={isSubmitting}
        onClose={closeFormModal}
        onSubmit={handleFormSubmit}
      />

      <ConfirmDeleteModal
        isOpen={isDeleteOpen}
        title="Delete User"
        itemName={deleteUserName}
        isLoading={isDeleting}
        onClose={closeDeleteModal}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}
