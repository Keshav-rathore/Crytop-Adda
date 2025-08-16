import CoinTable from "../components/CoinTable";
import PageSlider from "../components/PageSlider";
import { useState } from "react";

function LandingPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageNumber, setPageNumber] = useState(1);
  return (
    <>
      <CoinTable currentPage={currentPage} pageNumber={pageNumber} />
      <PageSlider currentPage={currentPage} setCurrentPage={setCurrentPage} pageNumber={pageNumber} setPageNumber={setPageNumber} />
    </>
  );
}

export default LandingPage;
