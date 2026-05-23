import { useState } from "react";
import PageBreadcrumb from "../components/common/PageBreadCrumb";
import UserMetaCard from "../components/UserProfile/UserMetaCard";
import UserInfoCard from "../components/UserProfile/UserInfoCard";
import UserAddressCard from "../components/UserProfile/UserAddressCard";
import PageMeta from "../components/common/PageMeta";
import { User } from "../types/user";
import { Role } from "../types/role";

const seededRoles: Role[] = [
  { id: "role-1", role_name: "Administrator" },
  { id: "role-2", role_name: "Manager" },
  { id: "role-3", role_name: "Editor" },
  { id: "role-4", role_name: "Viewer" },
];

const seededCurrentUser: User = {
  id: "user-current",
  first_name: "Musharof",
  last_name: "Chowdhury",
  email: "randomuser@pimjo.com",
  mobile_no: "9876543210",
  role_id: "role-2",
  gender: "male",
  address: "Phoenix, Arizona, United States",
};

export default function UserProfiles() {
  const [user, setUser] = useState<User>(seededCurrentUser);
  const [roles] = useState<Role[]>(seededRoles);

  const handleUserUpdate = (updates: Partial<User>) => {
    setUser((prev) => ({ ...prev, ...updates }));
  };

  return (
    <>
      <PageMeta
        title="Profile | USO Warkari"
        description="View and update your USO Warkari user profile information, contact details and address."
      />
      <PageBreadcrumb pageTitle="Profile" />
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <h3 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-7">
          Profile
        </h3>
        <div className="space-y-6">
          <UserMetaCard user={user} roles={roles} onUpdate={handleUserUpdate} />
          <UserInfoCard user={user} roles={roles} onUpdate={handleUserUpdate} />
          <UserAddressCard user={user} onUpdate={handleUserUpdate} />
        </div>
      </div>
    </>
  );
}
