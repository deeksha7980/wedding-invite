import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import Story from "./components/Story";
import Events from "./components/Events";
import Gallery from "./components/Gallery";
import Carousel from "./components/Carousel";
import Last from "./components/Last";

function App() {
  return (
    <div>
      <Hero />
      <Countdown />
      <Events />
      <Story />
      <Carousel/>
      <Gallery />
      <Last/>
      
    </div>
  );
}

export default App;