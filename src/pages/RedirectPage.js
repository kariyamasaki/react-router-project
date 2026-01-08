import React from "react";

import { useNavigate } from "react-router-dom";


const RedirectPage = () => {

  const navigate = useNavigate();


  return (

    <div style={{ textAlign: "center" }}>

      <h1>Страница Redirect</h1>

      <button onClick={() => navigate("/")}>Вернуться на главную</button>

    </div>

  );

};


export default RedirectPage;