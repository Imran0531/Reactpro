// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import Home from "./pages/Home";
// import Resume from "./pages/resume"; 
// import "./App.css"; 

// function App() {
//   return (
//     <div>
//       <header>
//         <Navbar />
//       </header>
//       <main>
//         <Home />
//       </main>
//       <footer>
//         <Footer />
//       </footer>
//     </div>
//   );
// }

// export default App;

// src/App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Resume from "./pages/resume";

function App() {
  return (
    <Router>
      <header>
        <Navbar />
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </main>
      <footer>
        <Footer />
      </footer>
    </Router>
  );
}

export default App;
