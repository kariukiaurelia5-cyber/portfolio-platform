import { useState } from "react";
import Header from "./components/Header";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";
import Footer from "./components/Footer";
import "./styles/main.css";

function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Brand Website",
      description: "A modern corporate branding website",
    },
    {
      id: 2,
      title: "Mobile App UI",
      description: "A clean mobile app UI design project",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (newProject) => {
    setProjects([...projects, newProject]);
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <main className="container">
        <ProjectForm addProject={addProject} />
        <ProjectList projects={filteredProjects} />
      </main>

      <Footer />
    </>
  );
}

export default App;
 