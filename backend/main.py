import os
import json
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from dotenv import load_dotenv
import groq

load_dotenv()

app = FastAPI()

# Allow CORS for local React development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to the specific frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Groq client
client = groq.Groq(api_key=os.environ.get("GROQ_API_KEY"))

class GenerationRequest(BaseModel):
    notes: str
    marks: str
    difficulty: str
    types: List[str]

DISTRIBUTION_RULES = {
  "Easy": "60% Easy, 30% Medium, 10% Hard",
  "Medium": "20% Easy, 60% Medium, 20% Hard",
  "Hard": "10% Easy, 30% Medium, 60% Hard",
  "Mixed": "40% Easy, 40% Medium, 20% Hard"
}

def build_prompt(notes: str, marks: str, difficulty: str, types: List[str]) -> str:
    target_marks = int(marks) if marks.isdigit() else 100

    # Distribute marks based on the selected types
    mcq_count = 0
    short_count = 0
    essay_count = 0

    has_mcq = "MCQ" in types
    has_short = "Short Answer" in types
    has_essay = "Essay" in types

    remaining_marks = target_marks

    if has_essay and remaining_marks >= 20:
        essay_count = max(1, int((target_marks * 0.4) // 10))
        remaining_marks -= (essay_count * 10)

    if has_short and remaining_marks >= 10:
        short_count = max(1, int((remaining_marks * (0.7 if has_mcq else 1)) // 5))
        remaining_marks -= (short_count * 5)

    if has_mcq:
        mcq_count = remaining_marks
        remaining_marks = 0
    elif remaining_marks > 0:
        if has_short:
            short_count += remaining_marks // 5
            remaining_marks %= 5
        if has_essay and remaining_marks >= 10:
            essay_count += remaining_marks // 10

    difficulty_distribution = DISTRIBUTION_RULES.get(difficulty, DISTRIBUTION_RULES["Mixed"])

    mcq_text = f"- {mcq_count} MCQ questions" if has_mcq else ""
    short_text = f"- {short_count} Short Answer questions" if has_short else ""
    essay_text = f"- {essay_count} Essay questions" if has_essay else ""

    distribution_text = f"""
    Generate EXACTLY this quantity distribution of questions to total {target_marks} marks:
    {mcq_text}
    {short_text}
    {essay_text}
    """.strip()

    return f"""You are an intelligent Question Generator AI. Your task is to analyze the provided study notes and generate high-quality questions from it.

1. ANALYZE the content thoroughly: identify key concepts, definitions, facts, processes, and relationships.
2. GENERATE questions across multiple difficulty levels according to this target distribution: {difficulty_distribution}.
   - Easy: Recall-based, factual questions
   - Medium: Comprehension and application questions
   - Hard: Analysis, evaluation, and synthesis questions
3. COVER the requested question types ONLY.

REQUIREMENTS:
{distribution_text}
- Do NOT generate question types outside the ones explicitly requested above.
- Only generate questions based on the provided content — do not add outside information.
- Avoid repetitive or trivially similar questions.
- Ensure questions are clear, unambiguous, and grammatically correct.
- For MCQs, all 3 distractors (wrong options) MUST be highly plausible.

STRICT OUTPUT FORMAT — respond only with a JSON array containing ALL questions. No markdown, no preamble:
[
  {{
    "id": 1,
    "type": "MCQ" | "Short Answer" | "Essay",
    "difficulty": "Easy" | "Medium" | "Hard",
    "question": "...",
    "options": ["A. ...", "B. ...", "C. ...", "D. ..."],  // only if type is MCQ
    "correct_option": "A",  // only if type is MCQ (A/B/C/D)
    "answer": "..."  // model answer for Short Answer and Essay (brief explanation for MCQ)
  }}
]

NOTES:
{notes}"""

@app.post("/generate")
def generate_questions(request: GenerationRequest):
    if not request.notes.strip():
        raise HTTPException(status_code=400, detail="Notes cannot be empty.")
    if not request.types:
        raise HTTPException(status_code=400, detail="Must select at least one question type.")

    if not os.environ.get("GROQ_API_KEY"):
        raise HTTPException(status_code=500, detail="Backend configuration error: GROQ_API_KEY is missing.")

    # Truncate notes if they are too long to avoid token limits
    MAX_CHARS = 25000
    safe_notes = request.notes
    if len(request.notes) > MAX_CHARS:
        safe_notes = request.notes[:MAX_CHARS] + "\n\n[CONTENT TRUNCATED DUE TO LENGTH LIMITS]"

    try:
        prompt = build_prompt(safe_notes, request.marks, request.difficulty, request.types)
        
        chat_completion = client.chat.completions.create(
            messages=[
                {
                    "role": "system",
                    "content": "You are an expert educator. Always respond with valid JSON only — no markdown, no explanation, no backticks."
                },
                {
                    "role": "user",
                    "content": prompt,
                }
            ],
            model="llama-3.3-70b-versatile",
            max_tokens=6000, # Increased to prevent text cutoffs
        )
        
        raw_response = chat_completion.choices[0].message.content
        
        # Robustly extract JSON array if there's surrounding text
        import re
        match = re.search(r'\[.*\]', raw_response, re.DOTALL)
        if match:
            clean_response = match.group(0)
        else:
            clean_response = raw_response.replace("```json", "").replace("```", "").strip()
            
        try:
            return json.loads(clean_response)
        except json.JSONDecodeError:
            # If it's still cut off, try to salvage it by closing the array
            # Find the last complete object
            salvaged = clean_response[:clean_response.rfind('}')+1] + ']'
            try:
                return json.loads(salvaged)
            except:
                raise ValueError("JSON response was too garbled to parse safely.")

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Generation failed: {str(e)}")

# Add a simple health check route
@app.get("/health")
def health_check():
    return {"status": "ok"}
