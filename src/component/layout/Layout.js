import { React, useState } from "react";
import Header from "../header/Header.js";
import Footer from "../footer/Footer.js";
import Home from "../home/Home.js";
function Layout() {
  const [token, setToken] = useState(sessionStorage.getItem("token"));
  return (
    <>
      <Header id="home" token={token} />
      <Home />
      <Footer />
    </>
  );
}

export default Layout;
