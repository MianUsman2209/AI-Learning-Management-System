from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.config import settings
from app.models.user import User
from app.modules.ai_tutor.prompts import SYSTEM_PROMPT
from app.modules.ai_tutor.rag import retrieve_course_context


def _message_text(content: str | list[object]) -> str:
    if isinstance(content, str):
        return content
    return "\n".join(
        str(part.get("text", "")) if isinstance(part, dict) else str(part)
        for part in content
    )


def ask_tutor(db: Session, user: User, question: str) -> dict[str, str]:
    context = retrieve_course_context(db, user.id, question)
    provider = settings.ai_provider.lower()
    if provider == "gemini":
        if not settings.gemini_api_key:
            raise HTTPException(status_code=503, detail="Configure GEMINI_API_KEY to enable the AI tutor")
        from langchain_core.messages import HumanMessage, SystemMessage
        from langchain_google_genai import ChatGoogleGenerativeAI

        model = ChatGoogleGenerativeAI(
            model=settings.gemini_model,
            google_api_key=settings.gemini_api_key,
            temperature=0.3,
        )
        result = model.invoke(
            [
                SystemMessage(content=f"{SYSTEM_PROMPT}\n\nCourse material:\n{context}"),
                HumanMessage(content=question),
            ]
        )
        answer = _message_text(result.content)
    elif provider == "ollama":
        from langchain_core.messages import HumanMessage, SystemMessage
        from langchain_ollama import ChatOllama

        model = ChatOllama(
            base_url=settings.ollama_base_url,
            model=settings.ollama_model,
            temperature=0.3,
        )
        result = model.invoke(
            [
                SystemMessage(content=f"{SYSTEM_PROMPT}\n\nCourse material:\n{context}"),
                HumanMessage(content=question),
            ]
        )
        answer = _message_text(result.content)
    elif provider == "none":
        answer = (
            f"I don't have a generative AI provider configured yet. "
            f"{'Here is related material from your courses: ' + context[:1600] if context else 'Enroll in a course with lesson materials to give me context.'}"
        )
    else:
        raise HTTPException(status_code=503, detail="AI_PROVIDER must be set to 'none', 'gemini', or 'ollama'")
    return {"answer": answer, "source": "course materials" if context else "general"}