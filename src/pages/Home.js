import React, { useState, useEffect } from "react";


const Home = () => {

  const [time, setTime] = useState(new Date());

  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });


  useEffect(() => {

    const interval = setInterval(() => setTime(new Date()), 1000);


    const handleMouseMove = (event) => {

      setCursorPosition({ x: event.clientX, y: event.clientY });

    };

    window.addEventListener("mousemove", handleMouseMove);


    return () => {

      clearInterval(interval);

      window.removeEventListener("mousemove", handleMouseMove);

    };

  }, []);


  return (

    <div style={{ textAlign: "center" }}>

      <h1>Добро пожаловать!</h1>

      <p>Дата: {time.toLocaleDateString()}</p>

      <p>Время: {time.toLocaleTimeString()} (UTC {time.getTimezoneOffset() /
-60})</p>

      <p>UserAgent: {navigator.userAgent}</p>

      <p>

        ViewPort: {window.innerWidth}x{window.innerHeight}, Плотность
пикселей:{" "}

        {window.devicePixelRatio}

      </p>

      <p>Координаты курсора: X: {cursorPosition.x}, Y: {cursorPosition.y}</p>

    </div>

  );

};


export default Home;