import { AnimatePresence } from "framer-motion";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import PageTransition from "./components/PageTransition";
import Home from "./pages/Home";
import About from "./pages/About";
import Programs from "./pages/Programs";
import Trainers from "./pages/Trainers";
import TrainerProfile from "./pages/TrainerProfile";
import Membership from "./pages/Membership";
import AIPlan from "./pages/AIPlan";
import DayPass from "./pages/DayPass";
import Contact from "./pages/Contact";
import Location from "./pages/Location";
import NotFound from "./pages/NotFound";

function AppRoutes() {
  const location = useLocation();
  return (
    <>
      <CustomCursor />
      <Navbar />
      <AnimatePresence mode="wait"><PageTransition key={location.pathname}><Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/trainer" element={<Trainers />} />
        <Route path="/trainers/:slug" element={<TrainerProfile />} />
        <Route path="/membership" element={<Membership />} />
        <Route path="/ai-plan" element={<AIPlan />} />
        <Route path="/day-pass" element={<DayPass />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/location" element={<Location />} />
        <Route path="*" element={<NotFound />} />
      </Routes></PageTransition></AnimatePresence>
      <Footer />
    </>
  );
}
export default function App() { return <BrowserRouter><AppRoutes /></BrowserRouter>; }
