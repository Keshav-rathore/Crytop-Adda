import { useState } from "react";
import forward from "../assets/forward-arrow.png";
import backward from "../assets/backward-arrow.png";

function PageSlider({ currentPage, setCurrentPage ,pageNumber, setPageNumber}) {
  const totalPages = 100;
  const windowSize = 10;

  // Calculate start & end of the visible window
  const startPage = Math.max(1, currentPage - Math.floor(windowSize / 2));
  const endPage = Math.min(totalPages, startPage + windowSize - 1);

  const pages = [];
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      setPageNumber(page);
    }
  };

  return (
    <div className="border border-gray-300 rounded-lg p-2">
      <div className="flex items-center gap-2 px-2">
        {/* Backward button */}
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="disabled:opacity-50"
        >
          <img src={backward} alt="Previous" className="w-5 h-5" />
        </button>

        {/* Page buttons */}
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => goToPage(page)}
            className={`px-4 py-2 rounded-md transition ${
              currentPage === page
                ? "bg-blue-500 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {page}
          </button>
        ))}

        {/* Forward button */}
        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="disabled:opacity-50"
        >
          <img src={forward} alt="Next" className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export default PageSlider;
