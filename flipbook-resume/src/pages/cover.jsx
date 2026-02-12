import BookNavigation from "../components/bookNavigation";
import profileImg from "../assets/profile.png";

function Cover({ bookRef }) {
    return (
        <div
            onClick={() => bookRef.current?.pageFlip().flipNext()}
            style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#ff9500",
                padding: "40px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                cursor: "pointer"
            }}
        >
            <img
                src={profileImg}
                alt="Profile"
                style={{
                    width: "100px",
                    height: "100px",
                    borderRadius: "50%",
                    marginBottom: "20px",
                    objectFit: "cover"
                }}
            />

            <h1 style={{ fontSize: "42px", margin: "10px 0", color: "white" }}>
                Muskan Pundir
            </h1>

            <p style={{ fontSize: "20px", color: "rgba(255,255,255,0.95)" }}>
                Frontend Developer
            </p>

            <p style={{ fontSize: "14px", color: "white", opacity: 0.8 }}>
                Click to open
            </p>
        </div>
    );
}

export default Cover;
