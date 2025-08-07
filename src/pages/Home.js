import projects from "../data/projects";

function Home() {
  return (
    <div>
      <h1>Welcome to My Portfolio</h1>
      <p>This is a showcase of my projects.</p>
      <div>
        {projects.map((project, index) => (
          <div key={index} style={{ marginBottom: "1rem", padding: "1rem", border: "1px solid #ccc" }}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              View Project
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}


export default Home;
