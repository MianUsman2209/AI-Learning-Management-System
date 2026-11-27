from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.course import Course
from app.models.lesson import Lesson
from app.models.quiz import Quiz

DEMO_COURSES = [
    {
        "slug": "python-foundations",
        "title": "Python Foundations",
        "category": "Development",
        "level": "Beginner",
        "description": "Build a strong foundation in Python through practical, bite-sized lessons.",
        "duration_hours": 6,
        "image_url": "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
        "lessons": [
            ("Welcome to Python", "Python is a readable, versatile programming language. In this course, you will learn core syntax and write small programs.", "https://www.youtube.com/embed/kqtD5dpn9C8"),
            ("Variables and data types", "Variables store values. Common types include strings for text, integers and floats for numbers, and booleans for true or false values.", ""),
            ("Working with collections", "Lists preserve order and can be changed. Dictionaries map keys to values. Choose a collection based on how you need to access your data.", ""),
        ],
        "quiz": {
            "title": "Python foundations check-in",
            "questions": [
                {"id": 1, "prompt": "Which type represents a sequence of values?", "options": ["List", "Integer", "Boolean"], "answer": 0},
                {"id": 2, "prompt": "What does a dictionary store?", "options": ["Only numbers", "Key-value pairs", "Ordered functions"], "answer": 1},
            ],
        },
    },
    {
        "slug": "design-thinking",
        "title": "Design Thinking Essentials",
        "category": "Design",
        "level": "Beginner",
        "description": "Learn a human-centered process for understanding problems and testing ideas.",
        "duration_hours": 4,
        "image_url": "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80",
        "lessons": [
            ("Start with empathy", "Design thinking starts by understanding the people experiencing a problem. Listen, observe, and ask open-ended questions.", ""),
            ("Frame the problem", "A useful problem statement describes a specific person, need, and insight without prematurely prescribing a solution.", ""),
        ],
        "quiz": {
            "title": "Design thinking check-in",
            "questions": [
                {"id": 1, "prompt": "What is the first focus of design thinking?", "options": ["The feature list", "People and their needs", "The launch date"], "answer": 1},
            ],
        },
    },
    {
        "slug": "data-storytelling",
        "title": "Data Storytelling",
        "category": "Data Science",
        "level": "Intermediate",
        "description": "Turn analysis into clear, compelling stories that help teams make decisions.",
        "duration_hours": 5,
        "image_url": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
        "lessons": [
            ("Find the signal", "Begin with the decision your audience needs to make. Focus analysis on evidence that changes or clarifies that decision.", ""),
            ("Choose a visual", "Use a chart that matches the comparison: bars for categories, lines for trends, and scatterplots for relationships.", ""),
        ],
        "quiz": {
            "title": "Data storytelling check-in",
            "questions": [
                {"id": 1, "prompt": "Which chart is usually best for showing a trend over time?", "options": ["Line chart", "Pie chart", "Word cloud"], "answer": 0},
            ],
        },
    },
]


def seed_demo_courses(db: Session) -> None:
    for data in DEMO_COURSES:
        if db.scalar(select(Course.id).where(Course.slug == data["slug"])) is not None:
            continue
        course = Course(
            slug=data["slug"],
            title=data["title"],
            category=data["category"],
            level=data["level"],
            description=data["description"],
            duration_hours=data["duration_hours"],
            image_url=data["image_url"],
        )
        course.lessons = [
            Lesson(title=title, content=content, video_url=video_url, position=index)
            for index, (title, content, video_url) in enumerate(data["lessons"], start=1)
        ]
        course.quizzes = [Quiz(title=data["quiz"]["title"], questions=data["quiz"]["questions"])]
        db.add(course)
    db.commit()