from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os

from api.upload_routes import router as upload_router
from rag.retriever import retrieve_context
from api.analyzer_routes import router as analyzer_router
from api.job_routes import router as job_router
from api.interview_routes import router as interview_router
from api.evaluator_routes import router as evaluator_router
from api.career_routes import router as career_router
from api.settings_routes import router as settings_router
from api.analytics_routes import router as analytics_router
from core.db import init_db
from core.config import config
from core.logger import logger

app = FastAPI(title=config.APP_NAME)

@app.on_event("startup")
def on_startup():
    logger.info("Initializing Synapse AI Backend...")
    init_db()

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Global exception: {exc}")
    return JSONResponse(
        status_code=500,
        content={"message": "An unexpected error occurred processing your request."},
    )

origins = [origin.strip() for origin in config.ALLOWED_ORIGINS.split(",")]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins if origins != ["*"] else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health", tags=["system"])
def health_check():
    return {"status": "healthy", "version": "1.0.0"}

app.include_router(upload_router)
app.include_router(analyzer_router)
app.include_router(job_router)
app.include_router(interview_router)
app.include_router(evaluator_router)
app.include_router(career_router)
app.include_router(settings_router)
app.include_router(analytics_router)


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return {"message": "AI Backend Running"}


@app.post("/chat")
def chat(request: ChatRequest):
    try:
        # Retrieve resume context
        context = retrieve_context(request.message)

        # Build prompt
        prompt = f"""
        Use the following resume context to answer the question.

        Resume Context:
        {context}

        User Question:
        {request.message}
        """

        # Use OpenAI if API key is set, otherwise return context directly
        openai_api_key = os.getenv("OPENAI_API_KEY")
        if openai_api_key:
            import openai
            client = openai.OpenAI(api_key=openai_api_key)
            response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt}]
            )
            answer = response.choices[0].message.content
        else:
            answer = f"[AI chat requires OPENAI_API_KEY env var] Retrieved context: {context[:500] if context else 'No context found.'}"

        return {
            "response": answer,
            "retrieved_context": context
        }

    except Exception as e:
        return {"error": str(e)}
