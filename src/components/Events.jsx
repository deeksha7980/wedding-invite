function Events() {
return (
  <section
  style={{
    padding: "100px 20px",
    textAlign: "center",
    backgroundImage: "url('/images/events.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    position: "relative"
  }}
>

  <h2
    style={{
      fontSize: "clamp(50px,4vw,40px)",
      marginBottom: "50px",
      color:"gold"
    }}
  >
    Events
  </h2>

  <div
    style={{
      display: "flex",
      justifyContent: "center",
      gap: "30px",
      flexWrap: "wrap"
    }}
  >

    {/* HALDI */}
    <div style={cardStyle}>
      <img
        src="/images/haldi.png"
        alt="Haldi"
        style={imageStyle}
      />

      <div style={contentStyle}>
       <h3 style={{ color: "darkgreen" }}>Haldi Ceremony</h3>
      <p>04 April | Morning</p>
      </div>
    </div>


    {/* MEHNDI */}
    <div style={cardStyle}>
      <img
        src="/images/Mehndi.png"
        alt="Mehndi"
        style={imageStyle}
      />

      <div style={contentStyle}>
        <h3 style={{ color: "darkgreen" }}>Mehndi Ceremony</h3>
        <p>04 April | Evening</p>
      </div>
    </div>


    {/* WEDDING */}
    <div style={cardStyle}>
      <img
        src="/images/photo4.jpg"
        alt="Wedding"
        style={imageStyle}
      />

      <div style={contentStyle}>
        <h3 style={{ color: "darkgreen" }}>Wedding Ceremony</h3>
        <p>06 April | Morning</p>
      </div>
    </div>

  </div>

</section>


);
}

const cardStyle = {
width: "320px",
borderRadius: "12px",
overflow: "hidden",
background: "white",
boxShadow: "0 8px 25px rgba(0,0,0,0.08)"
};

const imageStyle = {
width: "100%",
height: "auto",
display: "block"
};

const contentStyle = {
padding: "20px"
};

export default Events;
