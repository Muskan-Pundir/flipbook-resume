import BookNavigation from "../components/bookNavigation";
import Page from "../components/page";

function Skills({ currentPage, bookRef, totalPages }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        backgroundColor: "#1e1e2f",
        padding: "40px",
        boxSizing: "border-box",
        color: "white"
      }}
    >
      <h2 style={{ marginBottom: "30px", textAlign: "center" }}>
        My Skills
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

        {/* Skill Item */}
        {[
          { name: "React", level: "90%" },
          { name: "JavaScript", level: "85%" },
          { name: "Redux Toolkit", level: "80%" },
          { name: "HTML & CSS", level: "95%" },
          { name: "Git & GitHub", level: "95%" },
          { name: "Python", level: "65%" },
          { name: "Java", level: "65%" },
          { name: "Go", level: "35%" }
        ].map((skill, index) => (
          <div key={index}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{skill.name}</span>
              <span>{skill.level}</span>
            </div>

            <div
              style={{
                height: "8px",
                backgroundColor: "#444",
                borderRadius: "5px",
                marginTop: "5px"
              }}
            >
              <div
                style={{
                  width: skill.level,
                  height: "100%",
                  backgroundColor: "#ff9500",
                  borderRadius: "5px"
                }}
              />
            </div>
          </div>
        ))}
      </div>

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
        {currentPage + 0}
      </div>
      <BookNavigation bookRef={bookRef} />

    </div>
  );
}

export default Skills;
