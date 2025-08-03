import { Routes, Route } from "react-router-dom";
import Staticlayout from "../layout/Staticlayout";
import Home from "../pages/Home";
import Cart from "../pages/Cart";
const AllScreen = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Staticlayout />}>
          <Route index element={<Home />} />
          <Route path="/cart" element={<Cart />} />
        </Route>
      </Routes>
    </>
  );
};

export default AllScreen;
