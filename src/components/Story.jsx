function Story() {
return (
<section
data-aos="fade-up"
style={{
position: "relative",
minHeight: "70vh",
backgroundImage: "url('/images/photo1.jpg')",
backgroundSize: "cover",
backgroundPosition: "center",
padding: "80px 20px",
textAlign: "center",
color: "white"
}}
>


  {/* dark overlay */}
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.45)"
    }}
  />

  <div
    style={{
      position: "relative",
      maxWidth: "900px",
      margin: "auto",
      display: "flex",
      flexDirection: "column",
      gap: "30px"
    }}
  >

    {/* Namrata Story */}
    <div
      style={{
        background: "rgba(255,255,255,0.15)",
        padding: "28px",
        borderRadius: "12px",
        backdropFilter: "blur(6px)"
      }}
    >
      <h3 style={{ marginBottom: "12px" }}>
        Namrata through Instagram
      </h3>

      <p style={{ lineHeight: "1.7" }}>
        ಹೆಂಗರಳ ಜೀವ <br />
        ಹೊಸದೊಂದು ಭಾವ <br />
        ಹೂಂಗುಡುವ ಚಿಟ್ಟೆ ಬಿಟ್ಟವ <br />
        <b>@venkatesh_venki_007 ❤️🧿</b>
      </p>
    </div>

    {/* Venkatesh Story */}
    <div
      style={{
        background: "rgba(255,255,255,0.15)",
        padding: "28px",
        borderRadius: "12px",
        backdropFilter: "blur(6px)"
      }}
    >
      <h3 style={{ marginBottom: "12px" }}>
        Venkatesh through Instagram
      </h3>

      <p style={{ lineHeight: "1.7" }}>
        ಹರಿವ ನದಿಯು ಯಾರಿಗಾಗಿ ಹರಿವುದೋ <br />
        ಬೀಸೋ ಗಾಳಿ ಯಾರ ಬಳಿ ಸುಳಿವುದೋ <br />
        ಈ ಪ್ರಪಂಚದಿ ಏನೇನು ನಡೆದರೂ <br />
        ನನ್ನ ಮನ ಅವಳಿಗಾಗಿ ಕುಣಿವುದು <br />
        <b>@namratha_tj ❤️</b>
      </p>
    </div>

  </div>

</section>


);
}

export default Story;
