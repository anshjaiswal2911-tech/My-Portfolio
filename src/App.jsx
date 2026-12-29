import Navbar from "./components/Navbar";
import CustomCursor from "./components/CustomUser";

import About from "./sections/about";
import LeetCode from "./sections/leetcode";
import Contact from "./sections/contact";
import Experience from "./sections/experience";
import Footer from "./sections/footer";
import Home from "./sections/home";
import Projects from "./sections/project";
import Skills from "./sections/skills";
import Testimonials from "./sections/testimonial";

export default function App() {
  return (
    <div className="relative bg-black text-white min-h-screen selection:bg-cyan-500 selection:text-black">
      <CustomCursor />

      <Navbar />

      <Home />
      <About />
      <LeetCode />
      <Skills />
      <Projects />
      <Experience />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}