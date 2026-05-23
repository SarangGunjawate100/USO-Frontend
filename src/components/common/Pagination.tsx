import { FC, useMemo } from "react";
import { AngleLeftIcon, AngleRightIcon } from "../../icons";

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  pageSizeOptions?: number[];
  siblingCount?: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  className?: string;
}

const DOTS = "…" as const;
type PageItem = number | typeof DOTS;

const range = (start: number, end: number): number[] => {
  const length = end - start + 1;
  return Array.from({ length }, (_, i) => start + i);
};

const buildPageItems = (
  totalPages: number,
  currentPage: number,
  siblingCount: number
): PageItem[] => {
  // Total slots: first + last + current + 2*siblings + 2 dots = 5 + 2*siblings
  const totalNumbers = 5 + siblingCount * 2;

  if (totalPages <= totalNumbers) {
    return range(1, totalPages);
  }

  const leftSibling = Math.max(currentPage - siblingCount, 1);
  const rightSibling = Math.min(currentPage + siblingCount, totalPages);

  const showLeftDots = leftSibling > 2;
  const showRightDots = rightSibling < totalPages - 1;

  if (!showLeftDots && showRightDots) {
    const leftCount = 3 + 2 * siblingCount;
    return [...range(1, leftCount), DOTS, totalPages];
  }

  if (showLeftDots && !showRightDots) {
    const rightCount = 3 + 2 * siblingCount;
    return [1, DOTS, ...range(totalPages - rightCount + 1, totalPages)];
  }

  return [
    1,
    DOTS,
    ...range(leftSibling, rightSibling),
    DOTS,
    totalPages,
  ];
};

const Pagination: FC<PaginationProps> = ({
  currentPage,
  totalItems,
  pageSize,
  pageSizeOptions = [5, 10, 25, 50],
  siblingCount = 1,
  onPageChange,
  onPageSizeChange,
  className = "",
}) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  const pageItems = useMemo(
    () => buildPageItems(totalPages, safePage, siblingCount),
    [totalPages, safePage, siblingCount]
  );

  if (totalItems === 0) return null;

  const startItem = (safePage - 1) * pageSize + 1;
  const endItem = Math.min(safePage * pageSize, totalItems);

  const goTo = (page: number) => {
    if (page < 1 || page > totalPages || page === safePage) return;
    onPageChange(page);
  };

  return (
    <div
      className={`flex flex-col gap-3 px-1 py-4 sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <div className="flex flex-col gap-2 text-sm text-gray-500 dark:text-gray-400 sm:flex-row sm:items-center sm:gap-4">
        <span>
          Showing{" "}
          <span className="font-medium text-gray-800 dark:text-white/90">
            {startItem}
          </span>{" "}
          to{" "}
          <span className="font-medium text-gray-800 dark:text-white/90">
            {endItem}
          </span>{" "}
          of{" "}
          <span className="font-medium text-gray-800 dark:text-white/90">
            {totalItems}
          </span>{" "}
          entries
        </span>
        {onPageSizeChange && (
          <label className="inline-flex items-center gap-2">
            <span>Rows per page:</span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="h-9 rounded-lg border border-gray-300 bg-transparent px-2 text-sm text-gray-700 shadow-theme-xs focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <nav
        aria-label="Pagination"
        className="flex flex-wrap items-center justify-end gap-1.5"
      >
        <button
          type="button"
          onClick={() => goTo(safePage - 1)}
          disabled={safePage === 1}
          aria-label="Previous page"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-500 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-gray-200 disabled:hover:bg-transparent disabled:hover:text-gray-500 dark:border-gray-700 dark:text-gray-400 dark:hover:border-brand-500 dark:hover:bg-brand-500/10 dark:hover:text-brand-400 dark:disabled:hover:border-gray-700 dark:disabled:hover:bg-transparent dark:disabled:hover:text-gray-400"
        >
          <AngleLeftIcon className="size-4" />
        </button>

        {pageItems.map((item, idx) =>
          item === DOTS ? (
            <span
              key={`dots-${idx}`}
              className="inline-flex h-9 w-9 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
            >
              {DOTS}
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => goTo(item)}
              aria-current={item === safePage ? "page" : undefined}
              className={`inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-sm transition ${
                item === safePage
                  ? "border-brand-500 bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600"
                  : "border-gray-200 text-gray-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-500 dark:border-gray-700 dark:text-gray-300 dark:hover:border-brand-500 dark:hover:bg-brand-500/10 dark:hover:text-brand-400"
              }`}
            >
              {item}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => goTo(safePage + 1)}
          disabled={safePage === totalPages}
          aria-label="Next page"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-500 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-gray-200 disabled:hover:bg-transparent disabled:hover:text-gray-500 dark:border-gray-700 dark:text-gray-400 dark:hover:border-brand-500 dark:hover:bg-brand-500/10 dark:hover:text-brand-400 dark:disabled:hover:border-gray-700 dark:disabled:hover:bg-transparent dark:disabled:hover:text-gray-400"
        >
          <AngleRightIcon className="size-4" />
        </button>
      </nav>
    </div>
  );
};

export default Pagination;
