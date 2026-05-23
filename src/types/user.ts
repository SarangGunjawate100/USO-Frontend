export type Gender = "male" | "female" | "other";

export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  mobile_no: string;
  role_id: string;
  gender: Gender;
  address: string;
  avatar_url?: string;
}

export interface UserFormValues {
  first_name: string;
  last_name: string;
  email: string;
  mobile_no: string;
  role_id: string;
  gender: Gender | "";
  address: string;
  password: string;
  confirm_password: string;
}

export type UserFormErrors = Partial<Record<keyof UserFormValues, string>>;

export type UserModalMode = "add" | "edit";
