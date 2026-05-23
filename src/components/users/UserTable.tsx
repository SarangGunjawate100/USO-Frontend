import { FC } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import { PencilIcon, TrashBinIcon } from "../../icons";
import { User } from "../../types/user";
import { Role } from "../../types/role";

interface UserTableProps {
  users: User[];
  roles: Role[];
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

const headerClasses =
  "px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400 whitespace-nowrap";

const formatGender = (gender: User["gender"]) =>
  gender.charAt(0).toUpperCase() + gender.slice(1);

const UserTable: FC<UserTableProps> = ({ users, roles, onEdit, onDelete }) => {
  const roleNameById = (id: string) =>
    roles.find((r) => r.id === id)?.role_name ?? "—";

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
            <TableRow>
              <TableCell isHeader className={headerClasses}>
                First Name
              </TableCell>
              <TableCell isHeader className={headerClasses}>
                Last Name
              </TableCell>
              <TableCell isHeader className={headerClasses}>
                Email
              </TableCell>
              <TableCell isHeader className={headerClasses}>
                Mobile Number
              </TableCell>
              <TableCell isHeader className={headerClasses}>
                Role
              </TableCell>
              <TableCell isHeader className={headerClasses}>
                Gender
              </TableCell>
              <TableCell isHeader className={headerClasses}>
                Address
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
            {users.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-5 py-10 text-center text-sm text-gray-500 dark:text-gray-400"
                >
                  <div className="flex flex-col items-center justify-center gap-2">
                    <span className="text-base font-medium text-gray-700 dark:text-gray-300">
                      No users found
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Click "Add User" to create your first user.
                    </span>
                  </div>
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="px-5 py-4 text-start text-sm text-gray-800 dark:text-white/90 whitespace-nowrap">
                    {user.first_name}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-start text-sm text-gray-800 dark:text-white/90 whitespace-nowrap">
                    {user.last_name}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-start text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {user.email}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-start text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {user.mobile_no}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-start text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {roleNameById(user.role_id)}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-start text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {formatGender(user.gender)}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-start text-sm text-gray-500 dark:text-gray-400 max-w-xs">
                    <span className="block truncate" title={user.address}>
                      {user.address}
                    </span>
                  </TableCell>
                  <TableCell className="px-5 py-4 text-end whitespace-nowrap">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(user)}
                        aria-label={`Edit ${user.first_name} ${user.last_name}`}
                        title="Edit user"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-500 dark:border-gray-700 dark:text-gray-400 dark:hover:border-brand-500 dark:hover:bg-brand-500/10 dark:hover:text-brand-400"
                      >
                        <PencilIcon className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(user)}
                        aria-label={`Delete ${user.first_name} ${user.last_name}`}
                        title="Delete user"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-error-300 hover:bg-error-50 hover:text-error-500 dark:border-gray-700 dark:text-gray-400 dark:hover:border-error-500 dark:hover:bg-error-500/10 dark:hover:text-error-400"
                      >
                        <TrashBinIcon className="size-4" />
                      </button>
                    </div>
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

export default UserTable;
