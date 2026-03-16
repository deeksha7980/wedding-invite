function Gallery() {

const photos = [
"/images/photo6.jpg",
"/images/photo1.jpg",
"/images/photo5.jpg",
"/images/photo2.jpg",
"/images/photo7.jpg",
];

return (
<section style={{ padding: "40px 0", textAlign: "center",backgroundColor:"lightblue" }}>


  <h2 style={{ marginBottom: "30px", color:"black" }}>Editor's Pick ( Swipe )</h2>

  <div
    style={{
      display: "flex",
      overflowX: "auto",
      gap: "20px",
      padding: "10px 20px",
      scrollSnapType: "x mandatory"
    }}
  >

    {photos.map((photo, index) => (
      <img
        key={index}
        src={photo}
        alt="us"
        style={{
          width: "500px",
          height: "300px",
          objectFit: "cover",
          borderRadius: "12px",
          flexShrink: 0,
          scrollSnapAlign: "center"
        }}
      />
    ))}

  </div>

</section>


);
}

export default Gallery;
