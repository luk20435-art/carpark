import { useEffect } from "react";
import { Image } from "react-bootstrap";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import AOS from "aos";
import "aos/dist/aos.css";
function Reserve() {
  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <>
      <Col id="reserve" className="container mt-5 resreve">
        <Row>
          <Col xl="12">
            <h2 className="text-center mb-5">การจอง</h2>
          </Col>
        </Row>
        <Row className="mt-5 mb-5">
          <Col
            xl="4"
            className="text-center p-2 mb-3"
            data-aos="fade-right"
            data-aos-duration="3000"
          >
            <h3>กรอกข้อมูลการจองรถ</h3>
            <Image
              className="mt-3"
              src="https://cdn.pixabay.com/photo/2017/06/10/07/18/list-2389219_640.png"
              alt="paper"
            />
          </Col>
          <Col
            xl="4"
            className="text-center p-2 mb-3"
            data-aos="fade-up"
            data-aos-anchor-placement="bottom-bottom"
            data-aos-duration="3000"
          >
            <h3>นำรถมาจอด</h3>
            <Image
              className="mt-3"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT75lKoVx8CaobZJ7gHkgL5PYKYB7Eh797KNw&s"
              alt="Los Angeles"
            />
          </Col>
          <Col
            xl="4"
            className="text-center p-2 mb-3"
            data-aos="fade-left"
            data-aos-duration="3000"
          >
            <h3>รับรถพร้อมชำระเงิน</h3>
            <Image
              className="mt-3"
              src="https://cdn-icons-png.flaticon.com/512/6192/6192245.png"
              alt="Los Angeles"
            />
          </Col>
        </Row>
      </Col>
    </>
  );
}

export default Reserve;
