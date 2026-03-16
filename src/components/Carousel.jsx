function Venue() {
return (
<section
style={{
minHeight: "70vh",
backgroundImage: "url('/images/photo8.jpg')",
backgroundSize: "cover",
backgroundPosition: "center",
display: "flex",
justifyContent: "center",
alignItems: "center",
padding: "40px"
}}
>


  <div
    style={{
      background: "rgba(255,255,255,0.2)",
      backdropFilter: "blur(10px)",
      padding: "40px 60px",
      borderRadius: "16px",
      textAlign: "center",
      boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
    }}
  >
    <h2
      style={{
        fontSize: "32px",
        marginBottom: "10px"
      }}
    >
      Venue
    </h2>

    <p
      style={{
        fontSize: "22px",
        margin: 0,
        font:'Great Vibes'
      }}
    >
      Lagaan Kalyana Mantapa<br/>
      111, 1st Main Road, Gadikoppa, Shivamogga, Karnataka 577205, India
    </p>

  </div>

</section>


);
}

export default Venue;
