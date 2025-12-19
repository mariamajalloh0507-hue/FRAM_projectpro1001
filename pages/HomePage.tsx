import { useNavigate } from "react-router-dom";
import HeroSection from "../src/components/HeroSection";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div>
      <HeroSection />

      {/* SHOP OUR SEASONAL SELECTION */}
      <section className="sectionCard">
        <h2>SHOP OUR SEASONAL SELECTION</h2>
        <p className="sub">Updated every week</p>

        <img
          className="cardImage"
          src="/images/shop.avif"
          alt="Basket of seasonal vegetables"
        />

        <p className="desc">
          New produce is added continuously as time goes by and the seasons
          change.
        </p>

        <button className="cta" onClick={() => navigate("/products")}>
          Browse our selection
        </button>
      </section>

      {/* ASK US ABOUT ANYTHING */}
      <section className="sectionCard" style={{ marginTop: "1px" }}>
        <h2>ASK US ABOUT ANYTHING</h2>
        <p className="sub">All your questions answered</p>

        <img
          className="cardImage"
          src="/images/ask.avif"
          alt="Farmer in a field"
        />

        <p className="desc">
          New produce is added continuously as time goes by and the seasons
          change.
        </p>

        <button className="cta" onClick={() => navigate("/chat")}>
          Go to chat
        </button>
      </section>
    </div>
  );
}