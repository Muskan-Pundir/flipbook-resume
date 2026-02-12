import { useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import Cover from "../pages/cover";
import About from "../pages/about";
import Skills from "../pages/skills";
import Projects from "../pages/projects";
import Contact from "../pages/contact";
import Education from "../pages/education";

function FlipBook() {
    const bookRef = useRef();
    const [currentPage, setCurrentPage] = useState(0);

    return (
        <div style={{
            height: "100vh",
            width: "100vw",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#faf7c7ff",
            overflow: "hidden"
        }}>
            <HTMLFlipBook
                width={500}
                height={600}
                size="fixed"
                onFlip={(e) => setCurrentPage(e.data)}
                minWidth={500}
                maxWidth={500}
                minHeight={600}
                maxHeight={600}
                showCover={true}
                ref={bookRef}
                mobileScrollSupport={false}
                clickEventForward={true}
                usePortrait={false}
                startPage={0}
                drawShadow={true}
                flippingTime={600}
                useMouseEvents={false}
                swipeDistance={50}
                showPageCorners={true}
                disableFlipByClick={false}
                style={{}}
                className="flip-book"
            >
                <div className="page"><Cover   bookRef={bookRef} /></div>
                <div className="page"><About bookRef={bookRef} currentPage={currentPage} totalPages={6} /></div>
                <div className="page">
                    <Education
                        bookRef={bookRef}
                        currentPage={currentPage}
                        totalPages={6}
                    />
                </div>

                <div className="page"><Skills   bookRef={bookRef} currentPage={currentPage} totalPages={6} /></div>
                <div className="page"><Projects   bookRef={bookRef} currentPage={currentPage} totalPages={6} /></div>
                <div className="page"><Contact   bookRef={bookRef}  currentPage={currentPage} totalPages={6} /></div>
            </HTMLFlipBook>
        </div>
    );
}

export default FlipBook;