// function Navbar() {
//   return (
//     <nav style={{ padding: "1rem", backgroundColor: "#282c34", color: "#fff" }}>
//       <h2>My Portfolio</h2>
//       <li><a href="public/resume.pdf" target="_blank">Resume</a></li>
//     </nav>
//   );
// }

// export default Navbar;
// src/components/Navbar.js
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "1rem", backgroundColor: "#282c34", color: "#fff" }}>
      <h2>My Portfolio</h2>
      <ul style={{ display: "flex", gap: "1rem", listStyle: "none" }}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/resume">Resume</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;


