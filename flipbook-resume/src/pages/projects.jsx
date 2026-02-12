import BookNavigation from "../components/bookNavigation";
import Page from "../components/page";

function Projects({ currentPage, bookRef, totalPages }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",   // important
      }}
    >
      <Page>
        <h2 style={{ color: "white", marginBottom: "20px" }}>
          Projects
        </h2>

        <div style={{ color: "white" }}>
          <h3>GitHub User Finder</h3>
          <p>A React app to search GitHub users</p>

          <h3 style={{ marginTop: "20px" }}>
            Customer Management System
          </h3>
          <p>Full-stack application for managing customers</p>

          <h3 style={{ marginTop: "20px" }}>
            Restaurant WebSite
          </h3>
          <p> Application for managing table booking and dishes.</p>
        </div>
      </Page>

      <div
        style={{
          position: "absolute",
          bottom: "15px",
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: "14px",
          opacity: 0.8,
          letterSpacing: "1px"
        }}
      >
        {currentPage + 1}
      </div>
      <BookNavigation bookRef={bookRef} />

    </div>
  );
}

export default Projects;
