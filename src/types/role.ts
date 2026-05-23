export interface Role {
  id: string;
  role_name: string;
}

export interface RoleFormValues {
  role_name: string;
}

export type RoleModalMode = "add" | "edit";
