export type BlogStatus = "active" | "inactive";

export type BlogApprovalStatus = "pending" | "approved" | "rejected";

export interface BlogCategory {
  id: string;
  name: string;
}

export interface Blog {
  id: string;
  blog_title: string;
  category_id: string;
  author_name: string;
  featured_image?: string;
  short_description: string;
  blog_description: string;
  tags: string[];
  publish_date: string;
  status: BlogStatus;
  approval_status: BlogApprovalStatus;
}

export interface BlogFormValues {
  blog_title: string;
  category_id: string;
  short_description: string;
  blog_description: string;
  tags: string;
  publish_date: string;
  status: BlogStatus | "";
}

export type BlogFormErrors = Partial<Record<keyof BlogFormValues, string>>;

export type BlogModalMode = "add" | "edit";
