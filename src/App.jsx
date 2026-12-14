import { Route, Routes } from "react-router";
import "./App.css";

import Landing from "./pages/Landing";
import SignIn from "./pages/SignIn";
import Shop from "./pages/Shop";
import Checkout from "./pages/Checkout";
import ShipMultipleAddresses from "./pages/ShipMultipleAddresses";
import ProductDetails from "./pages/ProductDetails";

import ScrollToTop from "./common/ScrollToTop/ScrollToTop";
import OurStory from "./pages/OurStory";
import CorporateGifting from "./pages/CorporateGifting";
import Events from "./pages/Events";
import Gifts from "./pages/Gifts";

const App = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/ship-multiple-addresses" element={<ShipMultipleAddresses />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/our-corporate-gifting" element={<CorporateGifting />} />
        <Route path="/events" element={<Events />} />
        <Route path="/gifts" element={<Gifts />} />
      </Routes>
    </>
  );
};

export default App;