from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.user import User
from app.modules.quizzes import repository
from app.modules.progress.repository import is_enrolled
from app.schemas.quiz import QuizRead, QuizResult, QuizSubmission


def list_quizzes(db: Session, course_id: int, user: User) -> list[QuizRead]:
    if not is_enrolled(db, user.id, course_id):
        raise HTTPException(status_code=403, detail="Enroll in this course to access quizzes")
    return [QuizRead.model_validate(quiz) for quiz in repository.list_quizzes(db, course_id, user.id)]


def submit_quiz(db: Session, quiz_id: int, user: User, payload: QuizSubmission) -> QuizResult:
    quiz = repository.get_quiz(db, quiz_id)
    if quiz is None:
        raise HTTPException(status_code=404, detail="Quiz not found")
    if not is_enrolled(db, user.id, quiz.course_id):
        raise HTTPException(status_code=403, detail="Enroll in this course to submit a quiz")
    correct = {str(question["id"]): int(question["answer"]) for question in quiz.questions}
    score = sum(payload.answers.get(question_id) == answer for question_id, answer in correct.items())
    repository.save_attempt(db, user.id, quiz_id, score, len(correct))
    return QuizResult(
        score=score,
        total=len(correct),
        percent=round(score / len(correct) * 100) if correct else 0,
        correct_answers=correct,
    )