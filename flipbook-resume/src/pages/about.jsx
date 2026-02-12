import { FaInstagram, FaTwitter, FaArrowLeft, FaArrowRight, FaFacebook, FaYoutube, FaTelegram } from "react-icons/fa";
import profileImg from "../assets/profile.png";
import resume from "../assets/resume.pdf"
import BookNavigation from "../components/bookNavigation";

function About({ bookRef, currentPage, totalPages }) {

    return (
        <div
            style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#ff9500",
                padding: "20px 20px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center"
            }}
        >
            {/* Profile Image */}
            <img
                src={profileImg}
                alt="Profile"
                style={{
                    width: "130px",
                    height: "130px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    marginBottom: "20px",
                    border: "4px solid white"
                }}
            />

            {/* Name */}
            <h2
                style={{
                    color: "white",
                    fontSize: "28px",
                    marginBottom: "5px"
                }}
            >
                Muskan Pundir
            </h2>

            {/* Profile Title */}
            <h4
                style={{
                    color: "white",
                    fontWeight: "normal",
                    marginBottom: "20px"
                }}
            >
                React Developer | Frontend Developer
            </h4>

            {/* Social Media Icons */}
            <div
                style={{
                    display: "flex",
                    gap: "20px",
                    marginBottom: "15px"
                }}
            >
                <a href="https://instagram.com/8096.rajput" target="_blank" rel="noreferrer">
                    <FaInstagram size={24} color="white" />
                </a>

                <a href="https://telegram.com/LearnWithMusk" target="_blank" rel="noreferrer">
                    <FaTelegram size={24} color="white" />
                </a>

                <a href="https://facebook.com/HimaniPundir" target="_blank" rel="noreferrer">
                    <FaFacebook size={24} color="white" />
                </a>

                <a href="https://youtube.com/Code&VibesFuel" target="_blank" rel="noreferrer">
                    <FaYoutube size={24} color="white" />
                </a>
            </div>

            {/* Intro */}
            <p
                style={{
                    color: "white",
                    lineHeight: "1.1",
                    fontSize: "16px",
                    maxWidth: "550px"
                }}
            >
                I am a Software Engineer dedicated to designing and developing
                modern, responsive, and high-performance web applications.
                With strong expertise in React and frontend technologies,
                I focus on writing clean, maintainable, and scalable code.

                I am passionate about problem-solving, improving system efficiency,
                and transforming ideas into powerful digital products.
                I believe in continuous growth and always strive to push
                my technical boundaries.

            </p>

            {/* Buttons */}
            <div style={{ marginTop: "30px" }}>
                <a href={resume} download="Muskan_Pundir_Resume.pdf">
                    <button
                        style={{
                            padding: "5px 10px",
                            margin: "5px",
                            backgroundColor: "#000",
                            color: "white",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer",
                            fontSize: "14px"
                        }}
                    >
                        Download Resume
                    </button>
                </a>

                <button
                    onClick={() => bookRef.current.pageFlip().flip(5)}
                    style={{
                        padding: "5px 10px",
                        margin: "5px",
                        backgroundColor: "#000",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontSize: "12px"
                    }}
                >
                    Contact Me
                </button>

                <div
                    style={{
                        position: "absolute",
                        bottom: "1px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        fontSize: "14px",
                        opacity: 0.8,
                        letterSpacing: "1px"
                    }}
                >
                    {currentPage + 0}
                </div>                <BookNavigation bookRef={bookRef} />

            </div>
        </div>
    );
}

export default About;
