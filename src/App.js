import React from "react";

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";

import RedirectPage from "./pages/RedirectPage";

import OpenClosePage from "./pages/OpenClosePage";


const App = () => {

  return (

    <Router>

      <div style={{ textAlign: "center" }}>

        <nav style={{ marginBottom: "20px" }}>

          <Link to="/" style={{ margin: "0 10px" }}>

            Главная

          </Link>

          <Link to="/redirect" style={{ margin: "0 10px" }}>

            Redirect

          </Link>

          <Link to="/open-close" style={{ margin: "0 10px" }}>

            Открыть/Закрыть

          </Link>

        </nav>

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/redirect" element={<RedirectPage />} />

          <Route path="/open-close" element={<OpenClosePage />} />

        </Routes>

      </div>

    </Router>

  );

};


export default App;