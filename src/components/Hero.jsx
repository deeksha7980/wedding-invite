function Hero() {
  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        backgroundImage: "url('/images/couple.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        textAlign: "center",
        padding: "20px"
      }}
    >
      <h1
        style={{
          fontSize: "clamp(55px,7vw,64px)",
          color:"white",
          marginBottom: "15px",
          fontWeight: "600",
          textShadow: "2px 2px 12px rgba(0,0,0,0.35)"
        }}
      >
        Namratha T J<br/> weds<br/> Venkatesh Prasad
      </h1>

      <h2
        style={{
          fontSize: "clamp(40px,4vw,32px)",
          color: "white ",
          lineHeight: "1.6",
          fontWeight: "500",
          textShadow: "200px 2px 10px rgba(0,0,0,0.3)"
        }}
      >
        Save the Date
        <br />
        06th April 2026
      </h2>
    </div>
  );
}

export default Hero;