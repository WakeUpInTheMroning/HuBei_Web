import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "@/contexts/AppContext";
import { MainLayout } from "@/layouts/MainLayout";
import Home from "@/pages/Home";
import DueDiligenceInput from "@/pages/DueDiligenceInput";
import ProjectApprovalInput from "@/pages/ProjectApprovalInput";
import ReportGeneration from "@/pages/ReportGeneration";

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="due-diligence-input" element={<DueDiligenceInput />} />
            <Route path="project-approval-input" element={<ProjectApprovalInput />} />
            <Route path="report-generation" element={<ReportGeneration />} />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
}
