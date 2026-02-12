import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

function BookNavigation({ bookRef, currentPage, totalPages }) {

  const isFirstSpread = currentPage === 0;
  const isLastSpread = currentPage >= totalPages - 2;

  return (
    <>
      {/* LEFT SIDE ARROW */}
      <FaArrowLeft
        size={20}
        color={isFirstSpread ? "gray" : "white"}
        style={{
          position: "absolute",
          bottom: "15px",
          left: "20px",
          cursor: isFirstSpread ? "not-allowed" : "pointer",
          opacity: isFirstSpread ? 0.4 : 1,
          zIndex: 10
        }}
        onClick={() => {
          if (!isFirstSpread) {
            bookRef.current?.pageFlip().flipPrev();
          }
        }}
      />

      {/* RIGHT SIDE ARROW */}
      <FaArrowRight
        size={20}
        color={isLastSpread ? "gray" : "white"}
        style={{
          position: "absolute",
          bottom: "15px",
          right: "20px",
          cursor: isLastSpread ? "not-allowed" : "pointer",
          opacity: isLastSpread ? 0.4 : 1,
          zIndex: 10
        }}
        onClick={() => {
          if (!isLastSpread) {
            bookRef.current?.pageFlip().flipNext();
          }
        }}
      />
    </>
  );
}

export default BookNavigation;
