import Banner from "../banner/Banner.js";
import About from "../about/About.js";
import Service from "../service/Service.js";
import Reserve from "../reserve/Reserve.js";
import Carpark from "../carpark/Carpark.js";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import { useMemo, useState } from "react";
function Home() {
  const [token, setToken] = useState(sessionStorage.getItem("token"));
  return (
    <>
      <Col className="container-full">
        <Row>
          <Banner />
        </Row>
      </Col>
      <About />
      <Service />
      <Reserve />
      <Carpark token={token} />
    </>
  );
}

export default Home;
