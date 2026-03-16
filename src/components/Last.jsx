function Venue() {
return (
<section
style={{
minHeight: "70vh",
backgroundImage: "url('/images/photo9.jpg')",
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
    

    <p
      style={{
        fontSize: "22px",
        margin: 0,
        font:'Great Vibes',
        color:'white'
      }}
    >
      Come, Bless us!<br/>
    </p>

  </div>

</section>


);
}

export default Venue;
