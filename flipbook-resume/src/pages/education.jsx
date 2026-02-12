import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import BookNavigation from "../components/bookNavigation";

function Education({ bookRef, currentPage, totalPages }) {
    return (
        <div
            style={{
                width: "100%",
                height: "100%",
                position: "relative",
                backgroundColor: "#2c2c3e",
                padding: "30px",
                boxSizing: "border-box",
                color: "white",
                display: "flex",
                flexDirection: "column",
                alignItems: "center"
            }}
        >
            <h2 style={{ marginBottom: "30px" }}>Education</h2>

            <div
                style={{
                    width: "80%",
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px"
                }}
            >
                {/* MCA */}
                <div
                    style={{
                        padding: "15px",
                        backgroundColor: "#3a3a52",
                        borderRadius: "6px",
                        fontSize: "14px"
                    }}
                >
                    <h4 style={{ margin: "0 0 5px 0" }}>
                        MCA
                    </h4>
                    <p style={{ margin: "0" }}>XYZ University</p>
                    <p style={{ margin: "0" }}>2021 – 2023</p>
                </div>

                {/* Graduation */}
                <div
                    style={{
                        padding: "15px",
                        backgroundColor: "#3a3a52",
                        borderRadius: "6px",
                        fontSize: "14px"
                    }}
                >
                    <h4 style={{ margin: "0 0 5px 0" }}>
                        Bachelor’s Degree
                    </h4>
                    <p style={{ margin: "0" }}>ABC College</p>
                    <p style={{ margin: "0" }}>2017 – 2020</p>
                </div>
                <div
                    style={{
                        padding: "15px",
                        backgroundColor: "#3a3a52",
                        borderRadius: "6px",
                        fontSize: "14px"
                    }}
                >
                    <h4 style={{ margin: "0 0 5px 0" }}>
                        Intermediate and High School
                    </h4>
                    <p style={{ margin: "0" }}>ABC College</p>
                    <p style={{ margin: "0" }}>2015 – 2017</p>
                </div>
            </div>

            {/* Page Number */}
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

export default Education;
