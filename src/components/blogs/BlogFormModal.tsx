import { FC, FormEvent, useEffect, useState } from "react";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import TextArea from "../form/input/TextArea";
import RichTextEditor from "../form/input/RichTextEditor";
import {
  Blog,
  BlogCategory,
  BlogFormErrors,
  BlogFormValues,
  BlogModalMode,
} from "../../types/blog";

interface BlogFormModalProps {
  isOpen: boolean;
  mode: BlogModalMode;
  initialBlog?: Blog | null;
  categories: BlogCategory[];
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (values: BlogFormValues) => void;
}

const emptyValues: BlogFormValues = {
  blog_title: "",
  category_id: "",
  short_description: "",
  blog_description: "",
  tags: "",
  publish_date: "",
  status: "",
};

const isRichTextFilled = (html: string) =>
  html.replace(/<(.|\n)*?>/g, "").trim().length > 0;

const selectClasses = (hasValue: boolean, hasError: boolean) =>
  `h-11 w-full appearance-none rounded-lg border bg-transparent px-4 py-2.5 pr-11 text-sm shadow-theme-xs focus:outline-hidden focus:ring-3 dark:bg-gray-900 ${hasError
    ? "border-error-500 focus:border-error-300 focus:ring-error-500/20 dark:border-error-500"
    : "border-gray-300 focus:border-brand-300 focus:ring-brand-500/20 dark:border-gray-700 dark:focus:border-brand-800"
  } ${hasValue
    ? "text-gray-800 dark:text-white/90"
    : "text-gray-400 dark:text-gray-400"
  }`;

const BlogFormModal: FC<BlogFormModalProps> = ({
  isOpen,
  mode,
  initialBlog,
  categories,
  isSubmitting = false,
  onClose,
  onSubmit,
}) => {
  const [values, setValues] = useState<BlogFormValues>(emptyValues);
  const [errors, setErrors] = useState<BlogFormErrors>({});

  useEffect(() => {
    if (!isOpen) return;
    if (mode === "edit" && initialBlog) {
      setValues({
        blog_title: initialBlog.blog_title,
        category_id: initialBlog.category_id,
        short_description: initialBlog.short_description,
        blog_description: initialBlog.blog_description,
        tags: initialBlog.tags.join(", "),
        publish_date: initialBlog.publish_date,
        status: initialBlog.status,
      });
    } else {
      setValues(emptyValues);
    }
    setErrors({});
  }, [isOpen, mode, initialBlog]);

  const setField = <K extends keyof BlogFormValues>(
    key: K,
    value: BlogFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (next: BlogFormValues): BlogFormErrors => {
    const e: BlogFormErrors = {};
    if (!next.blog_title.trim()) e.blog_title = "Blog title is required";
    if (!next.category_id) e.category_id = "Category is required";
    if (!next.short_description.trim())
      e.short_description = "Short description is required";
    if (!isRichTextFilled(next.blog_description))
      e.blog_description = "Blog description is required";
    if (!next.publish_date) e.publish_date = "Publish date is required";
    return e;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    onSubmit({
      ...values,
      blog_title: values.blog_title.trim(),
      short_description: values.short_description.trim(),
      tags: values.tags.trim(),
    });
  };

  const isEdit = mode === "edit";
  const title = isEdit ? "Edit Blog" : "Add Blog";
  const description = isEdit
    ? "Update the blog details below."
    : "Fill in the details below to publish a new blog.";
  const submitLabel = isEdit ? "Update Blog" : "Add Blog";
  const submittingLabel = isEdit ? "Updating..." : "Adding...";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className="max-w-[840px] m-4 max-h-[90vh] flex flex-col"
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex min-h-0 flex-1 flex-col"
      >
        <div className="flex-shrink-0 border-b border-gray-200 px-6 py-5 dark:border-gray-800 lg:px-8 lg:py-6">
          <h4 className="pr-12 text-lg font-semibold text-gray-800 dark:text-white/90">
            {title}
          </h4>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {description}
          </p>
        </div>

        <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto px-6 py-5 lg:px-8">
          <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="blog_title">
                Blog Title <span className="text-error-500">*</span>
              </Label>
              <Input
                id="blog_title"
                name="blog_title"
                placeholder="A great blog post title"
                value={values.blog_title}
                error={Boolean(errors.blog_title)}
                hint={errors.blog_title}
                onChange={(e) => setField("blog_title", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="category_id">
                Category <span className="text-error-500">*</span>
              </Label>
              <select
                id="category_id"
                name="category_id"
                value={values.category_id}
                onChange={(e) => setField("category_id", e.target.value)}
                className={selectClasses(
                  Boolean(values.category_id),
                  Boolean(errors.category_id)
                )}
              >
                <option value="" disabled>
                  Select a category
                </option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              {errors.category_id && (
                <p className="mt-1.5 text-xs text-error-500">
                  {errors.category_id}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="publish_date">
                Publish Date <span className="text-error-500">*</span>
              </Label>
              <Input
                id="publish_date"
                name="publish_date"
                type="date"
                value={values.publish_date}
                error={Boolean(errors.publish_date)}
                hint={errors.publish_date}
                onChange={(e) => setField("publish_date", e.target.value)}
              />
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="short_description">
                Short Description <span className="text-error-500">*</span>
              </Label>
              <TextArea
                placeholder="A one or two line summary..."
                rows={2}
                value={values.short_description}
                error={Boolean(errors.short_description)}
                hint={errors.short_description}
                onChange={(value) => setField("short_description", value)}
              />
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="blog_description">
                Blog Description <span className="text-error-500">*</span>
              </Label>
              <RichTextEditor
                placeholder="Write the full blog content here..."
                value={values.blog_description}
                error={Boolean(errors.blog_description)}
                hint={errors.blog_description}
                onChange={(value) => setField("blog_description", value)}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-shrink-0 flex-col-reverse gap-3 border-t border-gray-200 px-6 py-4 dark:border-gray-800 sm:flex-row sm:justify-end lg:px-8">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isSubmitting}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-5 py-3.5 text-sm text-white shadow-theme-xs transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-brand-300 sm:w-auto"
          >
            {isSubmitting ? submittingLabel : submitLabel}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default BlogFormModal;
