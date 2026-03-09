import { useState, useRef, useEffect } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500&display=swap');`;

const styles = `
  ${FONTS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; }

  .app {
    min-height: 100vh;
    background: #0a0a0f;
    color: #e8e4dc;
    position: relative;
    overflow-x: hidden;
  }

  .bg-grid {
    position: fixed; inset: 0; pointer-events: none; z-index: 0;
    background-image: linear-gradient(rgba(255,200,100,0.03) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255,200,100,0.03) 1px, transparent 1px);
    background-size: 48px 48px;
  }

  .bg-glow {
    position: fixed; top: -200px; right: -200px;
    width: 600px; height: 600px; border-radius: 50%;
    background: radial-gradient(circle, rgba(255,180,50,0.08) 0%, transparent 70%);
    pointer-events: none; z-index: 0;
  }

  .content { position: relative; z-index: 1; max-width: 900px; margin: 0 auto; padding: 16px 24px 48px; }

  .header { text-align: center; margin-bottom: 56px; }
  .header-badge {
    display: inline-block; background: rgba(255,180,50,0.12);
    border: 1px solid rgba(255,180,50,0.3); color: #ffb432;
    font-size: 11px; font-weight: 500; letter-spacing: 0.15em;
    text-transform: uppercase; padding: 6px 16px; border-radius: 100px;
    margin-bottom: 20px;
  }
  .header h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2.5rem, 6vw, 4rem);
    font-weight: 900; line-height: 1.1;
    color: #f5f0e8;
    margin-bottom: 16px;
  }
  .header h1 span { color: #ffb432; }
  .header p { color: #7a7568; font-size: 16px; font-weight: 300; max-width: 480px; margin: 0 auto; }

  .card {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 20px;
    padding: 32px;
    margin-bottom: 24px;
    backdrop-filter: blur(10px);
    transition: border-color 0.3s;
  }
  .card:hover { border-color: rgba(255,180,50,0.2); }

  .card-title {
    font-family: 'Playfair Display', serif;
    font-size: 18px; font-weight: 700;
    color: #f5f0e8; margin-bottom: 20px;
    display: flex; align-items: center; gap: 10px;
  }
  .card-title .icon {
    width: 32px; height: 32px; border-radius: 8px;
    background: rgba(255,180,50,0.15);
    display: flex; align-items: center; justify-content: center;
    font-size: 16px;
  }

  .upload-zone {
    border: 2px dashed rgba(255,180,50,0.25);
    border-radius: 14px;
    padding: 40px;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s;
    background: rgba(255,180,50,0.02);
  }
  .upload-zone:hover, .upload-zone.drag-over {
    border-color: rgba(255,180,50,0.6);
    background: rgba(255,180,50,0.05);
  }
  .upload-icon { font-size: 40px; margin-bottom: 12px; }
  .upload-zone h3 { font-size: 15px; font-weight: 500; color: #c8c4bc; margin-bottom: 6px; }
  .upload-zone p { font-size: 13px; color: #5a5650; }
  .upload-zone .file-name { color: #ffb432; font-weight: 500; margin-top: 8px; font-size: 14px; }

  .divider {
    display: flex; align-items: center; gap: 12px;
    margin: 20px 0; color: #3a3830; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;
  }
  .divider::before, .divider::after {
    content: ''; flex: 1; height: 1px; background: rgba(255,255,255,0.07);
  }

  textarea {
    width: 100%; min-height: 140px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 12px; padding: 16px;
    color: #e8e4dc; font-family: 'DM Sans', sans-serif;
    font-size: 14px; resize: vertical;
    transition: border-color 0.3s; outline: none;
  }
  textarea:focus { border-color: rgba(255,180,50,0.4); }
  textarea::placeholder { color: #4a4840; }

  .config-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  @media(max-width: 600px) { .config-grid { grid-template-columns: 1fr; } }

  .config-item label {
    display: block; font-size: 12px; font-weight: 500;
    color: #7a7568; text-transform: uppercase; letter-spacing: 0.08em;
    margin-bottom: 10px;
  }

  .slider-wrap { display: flex; align-items: center; gap: 14px; }
  input[type=range] {
    flex: 1; -webkit-appearance: none; height: 4px;
    background: rgba(255,255,255,0.1); border-radius: 4px; outline: none;
  }
  input[type=range]::-webkit-slider-thumb {
    -webkit-appearance: none; width: 16px; height: 16px;
    border-radius: 50%; background: #ffb432; cursor: pointer;
    box-shadow: 0 0 8px rgba(255,180,50,0.4);
  }
  .slider-val {
    min-width: 36px; text-align: center; font-size: 15px;
    font-weight: 500; color: #ffb432;
  }

  .tag-group { display: flex; flex-wrap: wrap; gap: 8px; }
  .tag {
    padding: 7px 14px; border-radius: 100px; font-size: 13px;
    border: 1px solid rgba(255,255,255,0.1);
    background: transparent; color: #7a7568;
    cursor: pointer; transition: all 0.2s;
  }
  .tag.active {
    background: rgba(255,180,50,0.15);
    border-color: rgba(255,180,50,0.5);
    color: #ffb432;
  }
  .tag:hover:not(.active) { border-color: rgba(255,255,255,0.2); color: #c8c4bc; }

  .btn-generate {
    width: 100%; padding: 18px;
    background: linear-gradient(135deg, #ffb432, #ff8c00);
    border: none; border-radius: 14px;
    font-family: 'Playfair Display', serif;
    font-size: 18px; font-weight: 700;
    color: #0a0a0f; cursor: pointer;
    transition: all 0.3s; letter-spacing: 0.02em;
    box-shadow: 0 8px 32px rgba(255,140,0,0.2);
  }
  .btn-generate:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 12px 40px rgba(255,140,0,0.35);
  }
  .btn-generate:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

  .loading {
    text-align: center; padding: 48px;
  }
  .loading-spinner {
    width: 48px; height: 48px; border-radius: 50%;
    border: 3px solid rgba(255,180,50,0.15);
    border-top-color: #ffb432;
    animation: spin 0.8s linear infinite;
    margin: 0 auto 20px;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .loading p { color: #7a7568; font-size: 14px; }
  .loading .loading-title {
    font-family: 'Playfair Display', serif;
    font-size: 20px; color: #f5f0e8; margin-bottom: 8px;
  }

  .questions-header {
    display: flex; justify-content: space-between; align-items: center;
    margin-bottom: 32px; flex-wrap: gap;
  }
  .questions-header h2 {
    font-family: 'Playfair Display', serif;
    font-size: 26px; color: #f5f0e8;
  }
  .questions-header span { color: #ffb432; }
  .btn-reset {
    padding: 8px 18px; border-radius: 100px;
    background: transparent; border: 1px solid rgba(255,255,255,0.15);
    color: #7a7568; font-size: 13px; cursor: pointer; transition: all 0.2s;
  }
  .btn-reset:hover { border-color: rgba(255,180,50,0.4); color: #ffb432; }

  .question-card {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px; padding: 28px;
    margin-bottom: 16px;
    animation: fadeUp 0.4s ease both;
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .q-meta { display: flex; gap: 8px; margin-bottom: 16px; flex-wrap: wrap; }
  .q-badge {
    padding: 3px 10px; border-radius: 100px; font-size: 11px;
    font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase;
  }
  .badge-mcq { background: rgba(99,179,237,0.15); color: #63b3ed; border: 1px solid rgba(99,179,237,0.3); }
  .badge-short { background: rgba(154,230,180,0.15); color: #9ae6b4; border: 1px solid rgba(154,230,180,0.3); }
  .badge-essay { background: rgba(253,230,138,0.15); color: #fde68a; border: 1px solid rgba(253,230,138,0.3); }
  .badge-easy { background: rgba(154,230,180,0.1); color: #68d391; }
  .badge-medium { background: rgba(253,230,138,0.1); color: #f6ad55; }
  .badge-hard { background: rgba(254,178,178,0.1); color: #fc8181; }

  .q-number {
    font-size: 11px; color: #4a4840; font-weight: 500; text-transform: uppercase; letter-spacing: 0.08em;
    margin-bottom: 6px;
  }
  .q-text {
    font-size: 16px; color: #e8e4dc; line-height: 1.7; font-weight: 400;
    margin-bottom: 16px;
  }

  .mcq-options { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
  .mcq-option {
    padding: 10px 16px; border-radius: 10px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    font-size: 14px; color: #9a9690; display: flex; gap: 10px; align-items: flex-start;
  }
  .mcq-option.correct {
    background: rgba(154,230,180,0.08);
    border-color: rgba(154,230,180,0.3);
    color: #9ae6b4;
  }
  .opt-letter { font-weight: 600; min-width: 18px; }

  .answer-toggle {
    display: flex; align-items: center; gap: 8px;
    background: none; border: 1px dashed rgba(255,255,255,0.1);
    border-radius: 8px; padding: 8px 14px;
    color: #5a5650; font-size: 13px; cursor: pointer; transition: all 0.2s;
    font-family: 'DM Sans', sans-serif;
  }
  .answer-toggle:hover { border-color: rgba(255,180,50,0.3); color: #ffb432; }

  .answer-box {
    margin-top: 14px; padding: 16px;
    background: rgba(255,180,50,0.05);
    border: 1px solid rgba(255,180,50,0.15);
    border-radius: 10px; font-size: 14px;
    color: #c8c4bc; line-height: 1.7;
  }
  .answer-box strong { color: #ffb432; display: block; margin-bottom: 6px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; }

  .error-box {
    background: rgba(254,178,178,0.08);
    border: 1px solid rgba(254,178,178,0.2);
    border-radius: 12px; padding: 20px;
    color: #fc8181; font-size: 14px; text-align: center;
    margin-top: 16px;
  }
`;

const DIFFICULTY_TAGS = ["Easy", "Medium", "Hard", "Mixed"];
const QUESTION_TYPES = ["MCQ", "Short Answer", "Essay"];

export default function NoteQuizAI() {
  const [notes, setNotes] = useState("");
  const [fileName, setFileName] = useState("");
  const [difficulty, setDifficulty] = useState("Mixed");
  const [selectedTypes, setSelectedTypes] = useState(["MCQ", "Short Answer", "Essay"]);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [revealedAnswers, setRevealedAnswers] = useState({});
  const [dragOver, setDragOver] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [examDetails, setExamDetails] = useState({
    subject: "",
    courseCode: "",
    timing: "3 Hours",
    marks: "100",
    batch: "2024-2025",
    examType: "Mid-Term Examination"
  });

  const fileRef = useRef();

  useEffect(() => {
    if (!window.jspdf) {
      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
      document.head.appendChild(script);
    }
    // Load PDF.js for text extraction
    if (!window.pdfjsLib) {
      const pdfScript = document.createElement("script");
      pdfScript.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.min.js";
      document.head.appendChild(pdfScript);
    }
  }, []);

  const exportPDF = () => {
    setExporting(true);
    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ unit: "pt", format: "a4" });
      const pw = doc.internal.pageSize.getWidth();
      const ph = doc.internal.pageSize.getHeight();
      const margin = 48;
      const usableW = pw - margin * 2;
      let y = margin;

      const addPage = () => { doc.addPage(); y = margin; };

      const checkY = (needed = 20) => { if (y + needed > ph - margin) addPage(); };

      // Header Layout: NoteQuiz AI Branding
      doc.setFillColor(255, 255, 255);
      doc.rect(0, 0, pw, 60, "F");
      doc.setDrawColor(0, 0, 0);
      doc.setLineWidth(1.5);
      doc.line(0, 60, pw, 60);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.setTextColor(0, 0, 0);
      doc.text("NoteQuiz AI — Generated Questions", margin, 38);

      doc.setFontSize(10);
      doc.setTextColor(80, 80, 80);
      doc.setFont("helvetica", "normal");
      doc.text(`Generated on ${new Date().toLocaleDateString()} · ${questions.length} Questions`, margin, 52);

      y = 80;

      // ----------------------------------------------------
      // EXAM DETAILS TABLE
      // ----------------------------------------------------
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(0, 0, 0);
      const title = examDetails.examType ? examDetails.examType.toUpperCase() : "EXAMINATION";
      doc.text(title, pw / 2, y, { align: "center" });

      y += 15;

      const startX = margin;
      const colW = usableW / 2;
      const rowH = 20;

      doc.setDrawColor(0, 0, 0);
      doc.setLineWidth(0.5);
      doc.setFontSize(10);

      // Row 1: Course Code & Subject
      doc.rect(startX, y, colW, rowH);
      doc.rect(startX + colW, y, colW, rowH);
      doc.setFont("helvetica", "bold");
      doc.text("Course Code:", startX + 5, y + 14);
      doc.setFont("helvetica", "normal");
      doc.text(examDetails.courseCode || "N/A", startX + 80, y + 14);

      doc.setFont("helvetica", "bold");
      doc.text("Subject:", startX + colW + 5, y + 14);
      doc.setFont("helvetica", "normal");
      doc.text(examDetails.subject || "N/A", startX + colW + 60, y + 14);
      y += rowH;

      // Row 2: Batch & Timing
      doc.rect(startX, y, colW, rowH);
      doc.rect(startX + colW, y, colW, rowH);
      doc.setFont("helvetica", "bold");
      doc.text("Batch/Year:", startX + 5, y + 14);
      doc.setFont("helvetica", "normal");
      doc.text(examDetails.batch || "N/A", startX + 80, y + 14);

      doc.setFont("helvetica", "bold");
      doc.text("Timing:", startX + colW + 5, y + 14);
      doc.setFont("helvetica", "normal");
      doc.text(examDetails.timing || "N/A", startX + colW + 60, y + 14);
      y += rowH;

      // Row 3: Total Marks
      doc.rect(startX, y, usableW, rowH);
      doc.setFont("helvetica", "bold");
      doc.text("Total Marks:", startX + 5, y + 14);
      doc.setFont("helvetica", "normal");
      doc.text(examDetails.marks || "N/A", startX + 80, y + 14);
      y += 30;

      // ----------------------------------------------------
      // SECTION INSTRUCTIONS CALCULATION (Table)
      // ----------------------------------------------------
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.text("Section Breakdown & Instructions:", margin, y);
      y += 15;

      const typeToSection = { "MCQ": "Section A", "Short Answer": "Section B", "Essay": "Section C" };
      const sortedQuestions = [...questions].sort((a, b) => {
        const order = { "MCQ": 1, "Short Answer": 2, "Essay": 3 };
        return order[a.type] - order[b.type];
      });

      // Compute section stats
      const sections = [];
      ["MCQ", "Short Answer", "Essay"].forEach(type => {
        const qCount = sortedQuestions.filter(q => q.type === type).length;
        if (qCount > 0) {
          const mkPerQ = type === "MCQ" ? 1 : (type === "Short Answer" ? 5 : 10);
          sections.push({
            name: typeToSection[type],
            type: type,
            totalQ: qCount,
            attendQ: qCount, // By default, attend all
            marksPerQ: mkPerQ,
            totalMarks: qCount * mkPerQ
          });
        }
      });

      // Render Section Table
      const secColW = usableW / 5;
      doc.setFillColor(240, 240, 240);
      doc.rect(startX, y, usableW, 20, "F");
      doc.rect(startX, y, usableW, 20); // border

      doc.setFontSize(9);
      doc.setFont("helvetica", "bold");
      doc.text("Section", startX + 5, y + 13);
      doc.text("Q Type", startX + secColW + 5, y + 13);
      doc.text("Total Qs", startX + secColW * 2 + 5, y + 13);
      doc.text("To Attend", startX + secColW * 3 + 5, y + 13);
      doc.text("Marks Coverage", startX + secColW * 4 + 5, y + 13);
      y += 20;

      doc.setFont("helvetica", "normal");
      sections.forEach(sec => {
        doc.rect(startX, y, usableW, 20);
        doc.text(sec.name, startX + 5, y + 13);
        doc.text(sec.type, startX + secColW + 5, y + 13);
        doc.text(sec.totalQ.toString(), startX + secColW * 2 + 5, y + 13);

        // 1-mark questions (MCQ) are always "Attend All"
        let attendText = sec.type === "MCQ" ? `All ${sec.totalQ}` : `Any ${sec.attendQ}`;

        doc.text(attendText, startX + secColW * 3 + 5, y + 13);
        doc.text(`${sec.totalMarks} Marks (${sec.attendQ} × ${sec.marksPerQ})`, startX + secColW * 4 + 5, y + 13);
        y += 20;
      });

      y += 20;
      let currentSectionRendered = "";

      sortedQuestions.forEach((q, i) => {
        checkY(80);

        // Render Section Header if it changed
        const secLabel = typeToSection[q.type];
        if (currentSectionRendered !== secLabel) {
          currentSectionRendered = secLabel;
          const secInfo = sections.find(s => s.name === secLabel);

          checkY(40);
          doc.setFillColor(230, 230, 230);
          doc.rect(margin, y, usableW, 24, "F");
          doc.setDrawColor(0, 0, 0);
          doc.rect(margin, y, usableW, 24);

          doc.setFont("helvetica", "bold");
          doc.setFontSize(11);
          doc.setTextColor(0, 0, 0);
          doc.text(`${secLabel} - ${q.type}`, margin + 10, y + 16);
          doc.setFontSize(9);

          let instructions = secInfo.type === "MCQ"
            ? `(Attempt ALL ${secInfo.totalQ} questions. Each carries ${secInfo.marksPerQ} Marks.)`
            : `(Attempt any ${secInfo.attendQ} questions. Each carries ${secInfo.marksPerQ} Marks.)`;
          doc.text(instructions, pw - margin - 10, y + 16, { align: "right" });

          y += 36;
        }

        // Question block
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);
        doc.setTextColor(0, 0, 0);
        doc.text(`Q${i + 1}.`, margin, y + 10);

        doc.setFont("helvetica", "normal");
        const qLines = doc.splitTextToSize(q.question, usableW - 24);
        checkY(qLines.length * 15 + 20);
        doc.text(qLines, margin + 24, y + 10);
        y += qLines.length * 15 + 10;

        // MCQ options
        if (q.type === "MCQ" && q.options) {
          y += 4;
          q.options.forEach((opt, oi) => {
            checkY(20);
            const letter = ["A", "B", "C", "D"][oi];

            doc.setTextColor(0, 0, 0);
            doc.setFontSize(10);
            const optText = `${letter}.  ${opt.replace(/^[A-D]\.\s*/, "")}`;
            const optLines = doc.splitTextToSize(optText, usableW - 40);

            // Draw a small empty circle for aesthetics
            doc.setDrawColor(150, 150, 150);
            doc.circle(margin + 28, y + 9, 3);
            doc.text(optLines, margin + 38, y + 12);

            y += optLines.length * 14 + 4;
          });
          y += 6;
        }

        // Removed the printed answer logic entirely to create a pure question paper

        // Space before next question
        y += 10;

        // Divider line between questions
        doc.setDrawColor(220, 220, 220);
        doc.setLineWidth(0.5);
        doc.line(margin, y, pw - margin, y);
        y += 15;
      });

      // Footer on last page
      doc.setFillColor(255, 255, 255); // White background
      doc.setDrawColor(0, 0, 0);
      doc.setLineWidth(0.5);
      doc.line(0, ph - 30, pw, ph - 30); // Top border for footer

      doc.rect(0, ph - 30, pw, 30, "F");
      doc.setTextColor(100, 100, 100);
      doc.setFontSize(8);
      doc.text("Generated by NoteQuiz AI · Powered by groq", margin, ph - 12);
      doc.text(`Page ${doc.internal.getNumberOfPages()}`, pw - margin - 40, ph - 12);

      doc.save(`NoteQuiz_Questions_${new Date().toISOString().slice(0, 10)}.pdf`);
    } catch (e) {
      console.error(e);
    }
    setExporting(false);
  };

  const toggleType = (t) => {
    setSelectedTypes(prev =>
      prev.includes(t) ? (prev.length > 1 ? prev.filter(x => x !== t) : prev) : [...prev, t]
    );
  };

  const handleFile = async (file) => {
    if (!file) return;
    setFileName(file.name);
    if (file.type === "text/plain") {
      const text = await file.text();
      setNotes(text);
    } else if (file.type === "application/pdf") {
      if (!window.pdfjsLib) {
        setNotes("PDF library is still loading. Please try again in request few seconds.");
        return;
      }
      try {
        setNotes("Extracting text from PDF, please wait...");
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js";

        const arrayBuffer = await file.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let fullText = "";

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const pageText = textContent.items.map(item => item.str).join(" ");
          fullText += pageText + "\n\n";
        }

        setNotes(fullText.trim());
      } catch (err) {
        console.error("PDF Parsing Error:", err);
        setNotes(`Error parsing PDF: ${err.message}\n\nPlease paste your notes manually.`);
      }
    } else {
      setNotes(`[File uploaded: ${file.name}]\n\nUnsupported file type for direct extraction. Please paste your notes in the text area manually.`);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault(); setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const generate = async () => {
    if (!notes.trim()) { setError("Please paste your notes or upload a text file."); return; }
    if (selectedTypes.length === 0) { setError("Select at least one question type."); return; }
    setLoading(true); setError(""); setQuestions([]); setRevealedAnswers({});

    try {
      // Send request to the Python backend
      const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";
      const res = await fetch(`${baseUrl}/generate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          notes: notes,
          marks: examDetails.marks || "100",
          difficulty: difficulty,
          types: selectedTypes
        })
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || "Error connecting to the question generation server.");
      }

      const parsed = await res.json();
      setQuestions(parsed);
    } catch (e) {
      console.error("Generation error:", e);
      setError(e.message || "Something went wrong generating questions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const toggleAnswer = (id) => setRevealedAnswers(p => ({ ...p, [id]: !p[id] }));

  const typeBadgeClass = (t) => t === "MCQ" ? "badge-mcq" : t === "Short Answer" ? "badge-short" : "badge-essay";
  const diffBadgeClass = (d) => d === "Easy" ? "badge-easy" : d === "Medium" ? "badge-medium" : "badge-hard";

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="bg-grid" />
        <div className="bg-glow" />
        <div className="content">

          {/* Header */}
          <div className="header">
            <div className="header-badge">✦ AI-Powered</div>
            <h1>Turn Notes Into<br /><span>Smart Questions</span></h1>
            <p>Upload your study notes and let AI craft exam-ready questions instantly.</p>
          </div>

          {questions.length === 0 && !loading && (
            <>
              {/* Upload */}
              <div className="card">
                <div className="card-title"><div className="icon">📄</div>Your Notes</div>
                <div
                  className={`upload-zone ${dragOver ? "drag-over" : ""}`}
                  onClick={() => fileRef.current.click()}
                  onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                >
                  <div className="upload-icon">⬆️</div>
                  <h3>Drop a file or click to upload</h3>
                  <p>Supports .txt files · PDF/DOCX: paste text below</p>
                  {fileName && <div className="file-name">📎 {fileName}</div>}
                </div>
                <input ref={fileRef} type="file" accept=".txt,.pdf,.docx" style={{ display: "none" }}
                  onChange={e => handleFile(e.target.files[0])} />
                <div className="divider">or paste notes</div>
                <textarea
                  placeholder="Paste your lecture notes, textbook content, or any study material here..."
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                />
              </div>

              {/* Config */}
              <div className="card">
                <div className="card-title"><div className="icon">⚙️</div>Configure Questions</div>
                <div className="config-grid">
                  <div className="config-item">
                    <label>Total Marks Goal</label>
                    <div className="slider-wrap">
                      <span className="slider-val" style={{ fontSize: "13px", color: "#7a7568" }}>Marks are currently linked to the Paper Details below. Type your target there.</span>
                    </div>
                  </div>
                  <div className="config-item">
                    <label>Difficulty Level</label>
                    <div className="tag-group">
                      {DIFFICULTY_TAGS.map(d => (
                        <button key={d} className={`tag ${difficulty === d ? "active" : ""}`}
                          onClick={() => setDifficulty(d)}>{d}</button>
                      ))}
                    </div>
                  </div>
                  <div className="config-item" style={{ gridColumn: "1 / -1" }}>
                    <label>Question Types (AI auto-generates counts to match marks)</label>
                    <div className="tag-group">
                      {QUESTION_TYPES.map(t => (
                        <button key={t} className={`tag ${selectedTypes.includes(t) ? "active" : ""}`}
                          onClick={() => toggleType(t)}>{t}</button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Exam Details Input Card */}
              <div className="card">
                <div className="card-title"><div className="icon">📝</div>Paper Details (For PDF Export)</div>
                <div className="config-grid">
                  <div className="config-item">
                    <label>Exam Title / Type</label>
                    <input
                      type="text"
                      style={{ width: "100%", padding: "10px", borderRadius: "8px", background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "#fff" }}
                      value={examDetails.examType}
                      onChange={e => setExamDetails({ ...examDetails, examType: e.target.value })}
                    />
                  </div>
                  <div className="config-item">
                    <label>Subject</label>
                    <input
                      type="text"
                      style={{ width: "100%", padding: "10px", borderRadius: "8px", background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "#fff" }}
                      value={examDetails.subject}
                      onChange={e => setExamDetails({ ...examDetails, subject: e.target.value })}
                    />
                  </div>
                  <div className="config-item">
                    <label>Course Code</label>
                    <input
                      type="text"
                      style={{ width: "100%", padding: "10px", borderRadius: "8px", background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "#fff" }}
                      value={examDetails.courseCode}
                      onChange={e => setExamDetails({ ...examDetails, courseCode: e.target.value })}
                    />
                  </div>
                  <div className="config-item">
                    <label>Batch / Year</label>
                    <input
                      type="text"
                      style={{ width: "100%", padding: "10px", borderRadius: "8px", background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "#fff" }}
                      value={examDetails.batch}
                      onChange={e => setExamDetails({ ...examDetails, batch: e.target.value })}
                    />
                  </div>
                  <div className="config-item">
                    <label>Total Marks</label>
                    <input
                      type="text"
                      style={{ width: "100%", padding: "10px", borderRadius: "8px", background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "#fff" }}
                      value={examDetails.marks}
                      onChange={e => setExamDetails({ ...examDetails, marks: e.target.value })}
                    />
                  </div>
                  <div className="config-item">
                    <label>Date / Timing</label>
                    <input
                      type="text"
                      style={{ width: "100%", padding: "10px", borderRadius: "8px", background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "#fff" }}
                      value={examDetails.timing}
                      onChange={e => setExamDetails({ ...examDetails, timing: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {error && <div className="error-box">⚠️ {error}</div>}

              <button className="btn-generate" onClick={generate}
                disabled={!notes.trim()}>
                Generate Paper for {examDetails.marks || 100} Marks →
              </button>
            </>
          )}

          {/* Loading */}
          {loading && (
            <div className="card loading">
              <div className="loading-spinner" />
              <div className="loading-title">Drafting Your Paper</div>
              <p>Analyzing notes and generating {examDetails.marks || 100} marks worth of {selectedTypes.join(", ")} questions...</p>
            </div>
          )}

          {/* Questions */}
          {questions.length > 0 && (
            <>
              <div className="questions-header">
                <h2>{questions.length} <span>Questions</span> Generated</h2>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <button
                    onClick={exportPDF}
                    disabled={exporting}
                    style={{
                      padding: "8px 20px", borderRadius: "100px",
                      background: "linear-gradient(135deg, #ffb432, #ff8c00)",
                      border: "none", color: "#0a0a0f",
                      fontSize: "13px", fontWeight: "600", cursor: "pointer",
                      opacity: exporting ? 0.6 : 1,
                      fontFamily: "'DM Sans', sans-serif",
                      display: "flex", alignItems: "center", gap: "6px"
                    }}>
                    {exporting ? "⏳ Exporting..." : "⬇ Export PDF"}
                  </button>
                  <button className="btn-reset" onClick={() => { setQuestions([]); setRevealedAnswers({}); }}>
                    ← Start Over
                  </button>
                </div>
              </div>

              {questions.map((q, i) => (
                <div key={q.id || i} className="question-card" style={{ animationDelay: `${i * 0.05}s` }}>
                  <div className="q-meta">
                    <span className={`q-badge ${typeBadgeClass(q.type)}`}>{q.type}</span>
                    <span className={`q-badge ${diffBadgeClass(q.difficulty)}`}>{q.difficulty}</span>
                  </div>
                  <div className="q-number">Question {i + 1}</div>
                  <div className="q-text">{q.question}</div>

                  {q.type === "MCQ" && q.options && (
                    <div className="mcq-options">
                      {q.options.map((opt, oi) => {
                        const letter = ["A", "B", "C", "D"][oi];
                        const isCorrect = revealedAnswers[i] && letter === q.correct_option;
                        return (
                          <div key={oi} className={`mcq-option ${isCorrect ? "correct" : ""}`}>
                            <span className="opt-letter">{letter}.</span>
                            <span>{opt.replace(/^[A-D]\.\s*/, "")}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <button className="answer-toggle" onClick={() => toggleAnswer(i)}>
                    {revealedAnswers[i] ? "🙈 Hide Answer" : "💡 Reveal Answer"}
                  </button>

                  {revealedAnswers[i] && (
                    <div className="answer-box">
                      <strong>
                        {q.type === "MCQ" ? `✓ Correct Answer: ${q.correct_option}` : "Model Answer"}
                      </strong>
                      {q.answer}
                    </div>
                  )}
                </div>
              ))}

              <div style={{ textAlign: "center", marginTop: 32 }}>
                <button className="btn-generate" style={{ maxWidth: 360 }}
                  onClick={() => { setQuestions([]); setRevealedAnswers({}); }}>
                  ← Generate New Questions
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
