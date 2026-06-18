
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Auth from "./pages/Auth";
import Landing from "./pages/Landing";
import TaskDetail from "./pages/TaskDetail";
import Feedback from "./pages/Feedback";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Signup from "./pages/Signup";
import Notifications from "./pages/Notifications";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>

      <Routes>
        <Route element={<Layout />}>
                <Route path="/auth" element={<Auth />} />
      <Route path="/" element={<Landing />} />
      <Route path="/projects/:projectId/tasks/:taskId" element={<TaskDetail />} />
      <Route path="/feedback" element={<Feedback />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/projects/:projectId" element={<ProjectDetail />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/login" element={<Login />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;