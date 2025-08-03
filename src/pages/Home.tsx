import { useState } from "react";
import Header from "../static/Header";
import Component from "../component/map"; 

const Home = () => {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <>
      <Header cartCount={cartCount} />
      <Component onAddToCart={handleAddToCart} />
      
    </>
  );
};

export default Home;
