
import "./App.css";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Contact from "./pages/Contact";

import {BrowserRouter, Routes, Route } from"react-router-dom";


function App() {
  return ( 
   <BrowserRouter> 
    <div className="App">
      <Navbar />
        <Routes>
          <Route path="/" exact element={<Home />} />
           <Route path="menu" exact element={<Menu />} />
           <Route path="About" exact element={<About />} />
           <Route path="contact" exact element={<Contact />} />
        </Routes>
        <Footer />
    </div>
   </BrowserRouter>
  );
}

export default App;
