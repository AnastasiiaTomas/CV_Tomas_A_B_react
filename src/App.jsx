import Header from './components/Header';
import Objective from './components/Objective';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Reviews from "./components/Reviews";
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const hour = new Date().getHours();

    if (hour >= 7 && hour < 21){
      setTheme("light")
    } else {
      setTheme("dark");
    }
  },[]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  return (
    <div className="max-w-[800px] mx-auto font-sans">
      <Header />
      <button onClick={toggleTheme}>
        {theme === "light" ? "Темний режим" : "Світлий режим"}
        </button>
      <Objective />
      <Experience />
      <Education />
      <Skills />
      <Reviews />
      <Footer />
      <ContactForm />
    </div>
  );
}

export default App;