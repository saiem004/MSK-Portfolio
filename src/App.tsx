import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import WorksPage from "./pages/WorksPage";
import LabsPage from "./pages/LabsPage";
import PathPage from "./pages/PathPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/path" element={<PathPage />} />
          <Route path="/tools" element={<Navigate to="/labs" replace />} />
          <Route path="/works" element={<WorksPage />} />
          <Route path="/labs" element={<LabsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
