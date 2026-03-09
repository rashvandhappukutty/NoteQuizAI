import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./HomePage";
import NoteQuizAI from "./NoteQuizAI";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;700&display=swap');`;

const globalStyles = `
  ${FONTS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { 
    font-family: 'DM Sans', sans-serif; 
    background: #0a0a0f;
    color: #e8e4dc;
    overflow-x: hidden;
  }
`;

import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
    const location = useLocation();
    const isHome = location.pathname === "/";

    return (
        <nav style={{
            position: "fixed", top: 0, width: "100%", zIndex: 100,
            background: "rgba(10, 10, 15, 0.7)", backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            padding: "16px 32px", display: "flex", justifyContent: "space-between", alignItems: "center"
        }}>
            <Link to="/" style={{
                fontFamily: "'Playfair Display', serif", fontSize: "20px",
                color: "#fff", textDecoration: "none", fontWeight: "700", letterSpacing: "0.5px"
            }}>
                NoteQuiz<span style={{ color: "#ffb432" }}>AI</span>
            </Link>
            <div style={{ display: "flex", gap: "24px" }}>
                <Link to="/" style={{
                    color: isHome ? "#fff" : "#888", textDecoration: "none",
                    fontSize: "14px", fontWeight: "500", transition: "color 0.2s"
                }}>Home</Link>
                <Link to="/quiz" style={{
                    color: !isHome ? "#ffb432" : "#888", textDecoration: "none",
                    fontSize: "14px", fontWeight: "500", transition: "color 0.2s"
                }}>Generate Exam</Link>
            </div>
        </nav>
    );
};

function App() {
    return (
        <>
            <style>{globalStyles}</style>
            <BrowserRouter>
                <Navbar />
                <div className="pt-fixed-nav" style={{ paddingTop: "70px" }}>
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/quiz" element={<NoteQuizAI />} />
                    </Routes>
                </div>
            </BrowserRouter>
        </>
    );
}

export default App;
