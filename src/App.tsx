import { Route, Routes } from "react-router";
import "./App.css";

import Header from "./components/elements/Header";
import ScrollToTop from "./components/elements/ScrollToTop";
import Footer from "./components/footer/Footer";
import Navigation from "./components/navigation/Navigation";
import AboutMe from "./pages/AboutMe";
import Contact from "./pages/Contact";
import ContentCreator from "./pages/ContentCreator";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Offer from "./pages/Offer";

function App() {
  return (
    <div className="App">
      <ScrollToTop />
      <Header />
      <Navigation />
      <main className="w-100 flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/o-mnie" element={<AboutMe />} />
          <Route path="/content-creator" element={<ContentCreator />} />
          <Route path="/oferta" element={<Offer />} />
          <Route path="/kontakt" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
