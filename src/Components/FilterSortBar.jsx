import { useState } from "react";

export default function FilterSortBar({ setLocalTag, setSortOrder }) {
  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);

  return (
    <>
      <div className="relative">
        <button
          type="button"
          className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 bgWhite border border-gray-200 roundedLg hover:bg-gray-50 focus:outline-none"
          data-menu-toggle="todo-filter-menu"
          onClick={() => setShowFilter(!showFilter)}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414V19a1 1 0 01-.553.894l-2 1A1 1 0 0110 20v-6.293L3.293 7.293A1 1 0 013 6.586V4z"
            ></path>
          </svg>
          Filter
        </button>
        {showFilter && (
          <div
            className="absolute right-0 mt-2 w-48 bgWhite border border-gray-200 rounded-xl shadowLg text-sm text-gray-700 py-2  z-40"
            id="todo-filter-menu"
            data-menu
          >
            <p className="px-4 pb-2 text-xs font-semibold text-gray-400 uppercase trackingWider">
              Filter by tag
            </p>
            <button
              type="button"
              className="w-full textLeft px-4 py-2 hover:bg-gray-50"
              onClick={() => setLocalTag("all")}
            >
              All
            </button>
            <button
              type="button"
              className="w-full textLeft px-4 py-2 hover:bg-gray-50"
              onClick={() => setLocalTag("design")}
            >
              Design
            </button>
            <button
              type="button"
              className="w-full textLeft px-4 py-2 hover:bg-gray-50"
              onClick={() => setLocalTag("operations")}
            >
              Operations
            </button>
            <button
              type="button"
              className="w-full textLeft px-4 py-2 hover:bg-gray-50"
              onClick={() => setLocalTag("marketing")}
            >
              Marketing
            </button>
            <button
              type="button"
              className="w-full textLeft px-4 py-2 hover:bg-gray-50"
              onClick={() => setLocalTag("creative")}
            >
              Creative
            </button>
            <button
              type="button"
              className="w-full textLeft px-4 py-2 hover:bg-gray-50"
              onClick={() => setLocalTag("development")}
            >
              Development
            </button>
            <button
              type="button"
              className="w-full textLeft px-4 py-2 hover:bg-gray-50"
              onClick={() => setLocalTag("backend")}
            >
              Backend
            </button>
            <button
              type="button"
              className="w-full textLeft px-4 py-2 hover:bg-gray-50"
              onClick={() => setLocalTag("setup")}
            >
              Setup
            </button>
            <button
              type="button"
              className="w-full textLeft px-4 py-2 hover:bg-gray-50"
              onClick={() => setLocalTag("infrastructure")}
            >
              Infrastructure
            </button>
            <button
              type="button"
              className="w-full textLeft px-4 py-2 hover:bg-gray-50"
              onClick={() => setLocalTag("documentation")}
            >
              Documentation
            </button>
          </div>
        )}
      </div>

      <div className="relative">
        <button
          type="button"
          className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 bgWhite border border-gray-200 roundedLg hover:bg-gray-50 focus:outline-none"
          data-menu-toggle="todo-sort-menu"
          onClick={() => setShowSort(!showSort)}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M8 12h12M12 18h8"
            ></path>
          </svg>
          Sort
        </button>
        {showSort && (
          <div
            className="absolute right-0 mt-2 w-48 bgWhite border border-gray-200 rounded-xl shadowLg text-sm text-gray-700 py-2  z-40"
            id="todo-sort-menu"
            data-menu
          >
            <p className="px-4 pb-2 text-xs font-semibold text-gray-400 uppercase trackingWider">
              Sort by date
            </p>
            <button
              type="button"
              className="w-full textLeft px-4 py-2 hover:bg-gray-50"
              onClick={() => setSortOrder("newest")}
            >
              Newest first
            </button>
            <button
              type="button"
              className="w-full textLeft px-4 py-2 hover:bg-gray-50"
              onClick={() => setSortOrder("oldest")}
            >
              Oldest first
            </button>
          </div>
        )}
      </div>
    </>
  );
}
