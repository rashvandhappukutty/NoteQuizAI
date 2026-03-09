import { Link } from "react-router-dom";

const styles = `
  .home-app {
    min-height: 100vh;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }


  .hero {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 0 24px;
    position: relative;
    z-index: 10;
    margin-top: -60px;
  }
  
  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(255,180,50,0.1);
    border: 1px solid rgba(255,180,50,0.2);
    color: #ffb432;
    padding: 8px 20px;
    border-radius: 100px;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-bottom: 32px;
    animation: fadeDown 0.8s ease both;
  }

  .hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(3rem, 8vw, 5.5rem);
    font-weight: 900;
    line-height: 1.05;
    color: #f5f0e8;
    max-width: 900px;
    margin-bottom: 24px;
    animation: fadeUp 0.8s ease 0.1s both;
  }
  .hero h1 .highlight {
    background: linear-gradient(135deg, #ffb432, #ff8c00);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .hero p {
    font-size: clamp(1.1rem, 2vw, 1.3rem);
    color: #9a9690;
    max-width: 600px;
    line-height: 1.6;
    margin-bottom: 48px;
    animation: fadeUp 0.8s ease 0.2s both;
  }

  .cta-group {
    display: flex;
    gap: 16px;
    animation: fadeUp 0.8s ease 0.3s both;
  }
  
  .btn-primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 18px 40px;
    background: linear-gradient(135deg, #ffb432, #ff8c00);
    color: #0a0a0f;
    font-family: 'DM Sans', sans-serif;
    font-size: 17px;
    font-weight: 700;
    text-decoration: none;
    border-radius: 100px;
    transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(255,140,0,0.2);
  }
  .btn-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(255,140,0,0.4);
  }

  /* Decorative Background Elements */
  .bg-grid {
    position: absolute; inset: 0; pointer-events: none; z-index: 0;
    background-image: linear-gradient(rgba(255,200,100,0.03) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255,200,100,0.03) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(circle at center, black 40%, transparent 80%);
    -webkit-mask-image: radial-gradient(circle at center, black 40%, transparent 80%);
  }

  .ambient-light {
    position: absolute;
    width: 800px;
    height: 800px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255,140,0,0.15) 0%, transparent 60%);
    top: -400px;
    left: 50%;
    transform: translateX(-50%);
    pointer-events: none;
    z-index: 0;
  }

  /* Feature Cards */
  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
    max-width: 1100px;
    margin: 0 auto 80px;
    padding: 0 24px;
    position: relative;
    z-index: 10;
    animation: fadeUp 0.8s ease 0.5s both;
  }
  @media (max-width: 900px) {
    .features-grid { grid-template-columns: 1fr; max-width: 500px; }
  }

  .feature-card {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.06);
    padding: 32px;
    border-radius: 20px;
    backdrop-filter: blur(10px);
    transition: all 0.3s;
  }
  .feature-card:hover {
    border-color: rgba(255,180,50,0.3);
    background: rgba(255,255,255,0.04);
    transform: translateY(-5px);
  }

  .f-icon {
    width: 48px; height: 48px;
    background: rgba(255,180,50,0.1);
    color: #ffb432;
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-size: 24px;
    margin-bottom: 20px;
  }
  .feature-card h3 {
    font-family: 'Playfair Display', serif;
    font-size: 20px; color: #f5f0e8; margin-bottom: 12px;
  }
  .feature-card p {
    font-size: 14px; color: #7a7568; line-height: 1.6;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeDown {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

export default function HomePage() {
  return (
    <>
      <style>{styles}</style>
      <div className="home-app">
        <div className="bg-grid" />
        <div className="ambient-light" />

        <header className="hero">
          <div className="hero-badge">✦ Powered by LLaMA 3.3</div>
          <h1>
            Turn passive notes into <br />
            <span className="highlight">active mastery.</span>
          </h1>
          <p>
            Instantly generate perfectly structured, formal exam papers from any PDF, textbook, or lecture notes. Tailor your marks, configure short answers & essays, and export directly to PDF.
          </p>
          <div className="cta-group">
            <Link to="/quiz" className="btn-primary">
              Launch Generator ➔
            </Link>
          </div>
        </header>

        <section className="features-grid">
          <div className="feature-card">
            <div className="f-icon">📄</div>
            <h3>Drop Any Context</h3>
            <p>Upload your messy lecture notes, massive PDFs, or raw text directly into the engine. We handle the parsing instantly.</p>
          </div>
          <div className="feature-card">
            <div className="f-icon">🎯</div>
            <h3>Target Specific Marks</h3>
            <p>Dial in your exact total exam marks. Our engine flawlessly balances MCQs, short answers, and essays to hit your target.</p>
          </div>
          <div className="feature-card">
            <div className="f-icon">🖨️</div>
            <h3>Export to Paper</h3>
            <p>Generate beautifully formatted, printable question papers complete with metadata tables and section rules in one click.</p>
          </div>
        </section>

      </div>
    </>
  );
}
