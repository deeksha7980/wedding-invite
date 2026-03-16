import { useState, useEffect } from "react";

function Countdown() {

  const weddingDate = new Date("April 06, 2026").getTime();
  const [time, setTime] = useState(weddingDate - Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(weddingDate - Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, [weddingDate]);

  const days = Math.floor(time / (1000 * 60 * 60 * 24));
  const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));

  return (
    <section
      style={{
        position: "relative",
        minHeight: "70vh",
        backgroundImage: "url('/images/photo3.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px",
        textAlign: "center"
      }}
    >

      <h2
        style={{
          fontSize: "clamp(26px,4vw,36px)",
          color: "darkblue",
          marginBottom: "30px",
          textShadow: "2px 2px 10px rgba(0,0,0,0.4)"
        }}
      >
        Countdown to #EshNa
      </h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center"
        }}
      >

        <TimerBox label="Days" value={days} />
        <TimerBox label="Hours" value={hours} />
        <TimerBox label="Minutes" value={minutes} />

      </div>

    </section>
  );
}

function TimerBox({ label, value }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px 25px",
        borderRadius: "10px",
        minWidth: "90px",
        boxShadow: "0 6px 15px rgba(0,0,0,0.1)"
      }}
    >
      <h1 style={{ margin: 0, color: "#1f4fbf" }}>{value}</h1>
      <p style={{ margin: 0 }}>{label}</p>
    </div>
  );
}

export default Countdown;