import { Image } from "react-bootstrap";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";

function Banner() {
  return (
    <Row className="mt-0">
      <Col xl="12" className="text-center banner">
        <Image src="nom.png" className="fluid mt-1" alt="flud"></Image>
        <Col className="text center one">
          <p data-aos="zoom-out-right" data-aos-duration="1000">
            S.M. CARPARK
          </p>
          <h1 data-aos="zoom-out-right" data-aos-duration="3000">
            รับฝากรถสนามบินนครศรีธรรมราช
          </h1>
        </Col>
      </Col>
    </Row>
  );
}

export default Banner;
