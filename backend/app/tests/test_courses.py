from app.utils.helpers import DEMO_COURSES


def test_demo_courses_include_lesson_material_for_tutor():
    assert DEMO_COURSES
    assert all(course["lessons"] for course in DEMO_COURSES)
    assert all(all(lesson[1].strip() for lesson in course["lessons"]) for course in DEMO_COURSES)