import { Role } from "../types/role";
import { User } from "../types/user";
import { Blog, BlogCategory } from "../types/blog";

export const seededRoles: Role[] = [
  { id: "role-1", role_name: "Administrator" },
  { id: "role-2", role_name: "Manager" },
  { id: "role-3", role_name: "Editor" },
  { id: "role-4", role_name: "Viewer" },
];

export const seededUsers: User[] = [
  {
    id: "user-1",
    first_name: "Lindsey",
    last_name: "Curtis",
    email: "lindsey.curtis@example.com",
    mobile_no: "9876543210",
    role_id: "role-1",
    gender: "female",
    address: "221B Baker Street, London",
  },
  {
    id: "user-2",
    first_name: "Kaiya",
    last_name: "George",
    email: "kaiya.george@example.com",
    mobile_no: "9123456780",
    role_id: "role-2",
    gender: "female",
    address: "742 Evergreen Terrace, Springfield",
  },
  {
    id: "user-3",
    first_name: "Zain",
    last_name: "Geidt",
    email: "zain.geidt@example.com",
    mobile_no: "9988776655",
    role_id: "role-3",
    gender: "male",
    address: "1600 Pennsylvania Ave NW, Washington DC",
  },
  {
    id: "user-4",
    first_name: "Abram",
    last_name: "Schleifer",
    email: "abram.schleifer@example.com",
    mobile_no: "9871230000",
    role_id: "role-4",
    gender: "male",
    address: "10 Downing Street, London",
  },
];

export const seededCategories: BlogCategory[] = [
  { id: "cat-1", name: "Technology" },
  { id: "cat-2", name: "Business" },
  { id: "cat-3", name: "Lifestyle" },
  { id: "cat-4", name: "Travel" },
  { id: "cat-5", name: "Food" },
];

export const seededBlogs: Blog[] = [
  {
    id: "blog-1",
    blog_title: "Getting Started with React 19",
    category_id: "cat-1",
    author_name: "Lindsey Curtis",
    short_description:
      "An introduction to the new features and APIs shipped in React 19.",
    blog_description:
      "React 19 introduces native support for document metadata, improved server components, and new hooks that simplify common patterns. In this post we walk through the highlights and show practical examples.",
    tags: ["react", "frontend", "javascript"],
    publish_date: "2026-04-12",
    status: "active",
    approval_status: "approved",
  },
  {
    id: "blog-2",
    blog_title: "Scaling Your SaaS Pricing Model",
    category_id: "cat-2",
    author_name: "Kaiya George",
    short_description:
      "How to evolve from a single-plan startup into a tiered, value-based pricing strategy.",
    blog_description:
      "Pricing is a product decision as much as a financial one. We cover how to segment customers, design tiers that reflect value, and structure usage-based add-ons without alienating your core users.",
    tags: ["saas", "pricing", "growth"],
    publish_date: "2026-03-28",
    status: "active",
    approval_status: "pending",
  },
  {
    id: "blog-3",
    blog_title: "Minimalist Home Office Setups",
    category_id: "cat-3",
    author_name: "Zain Geidt",
    short_description:
      "Five quiet, focused home office ideas you can build on a small budget.",
    blog_description:
      "A great workspace is not about expensive gear. We break down five real home offices, the choices behind each setup, and the trade-offs between aesthetics and ergonomics.",
    tags: ["lifestyle", "remote-work", "minimalism"],
    publish_date: "2026-02-15",
    status: "inactive",
    approval_status: "pending",
  },
  {
    id: "blog-4",
    blog_title: "Hidden Gems in Coastal Portugal",
    category_id: "cat-4",
    author_name: "Abram Schleifer",
    short_description:
      "Beyond Lisbon and Porto — small towns that locals love and tourists rarely reach.",
    blog_description:
      "From cliffside villages in the Algarve to fishing harbors in the Alentejo, this guide covers the routes, the food, and the small bookings that make a coastal Portugal trip memorable.",
    tags: ["travel", "portugal", "europe"],
    publish_date: "2026-01-30",
    status: "active",
    approval_status: "rejected",
  },
];
