from app.utils.helpers import DEMO_COURSES


def test_demo_quiz_answers_reference_existing_options():
    for course in DEMO_COURSES:
        for question in course["quiz"]["questions"]:
            assert 0 <= question["answer"] < len(question["options"])