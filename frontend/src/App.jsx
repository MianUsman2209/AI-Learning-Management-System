import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import { useAuth } from "./hooks/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CourseLibrary from "./pages/CourseLibrary";
import CourseDetails from "./pages/CourseDetails";
import LessonViewer from "./pages/LessonViewer";
import QuizPage from "./pages/QuizPage";
import AITutor from "./pages/AITutor";
import LearningProgress from "./pages/LearningProgress";
import StudentProfile from "./pages/StudentProfile";
import Settings from "./pages/Settings";

function Protected({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

function PublicOnly({ children }) {
  const { user } = useAuth();
  return user ? <Navigate to="/dashboard" replace /> : children;
}

export default function App() {
  useEffect(() => {
    document.documentElement.classList.toggle("dark", localStorage.getItem("lms_theme") === "dark");
  }, []);

  return (
    <Routes>
      <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
      <Route path="/register" element={<PublicOnly><Register /></PublicOnly>} />
      <Route path="/" element={<Protected><DashboardLayout /></Protected>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="courses" element={<CourseLibrary enrolledOnly />} />
        <Route path="library" element={<CourseLibrary />} />
        <Route path="courses/:courseId" element={<CourseDetails />} />
        <Route path="courses/:courseId/lessons" element={<LessonViewer />} />
        <Route path="quizzes/:quizId" element={<QuizPage />} />
        <Route path="tutor" element={<AITutor />} />
        <Route path="progress" element={<LearningProgress />} />
        <Route path="profile" element={<StudentProfile />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}