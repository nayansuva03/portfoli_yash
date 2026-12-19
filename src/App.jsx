import Work from "./components/Work";
import AboutMe from "./components/AboutMe";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import ScrollToSection from "./components/ScrollToSection";


import { Routes, Route } from "react-router-dom";

function App() {

    const Home = () => <><Navbar /><Hero /><Work /><Footer /></>;

    return (
        <>
            <ScrollToSection />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/work" element={<Home />} />
                <Route path="/aboutme" element={<><Navbar /> <AboutMe /> <Footer /></>} />
                <Route path="/contact" element={<><Navbar /> <Contact /> <Footer /></>} />
            </Routes>
        </>
        
    );
}

export default App;