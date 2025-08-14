import { Image } from "react-bootstrap";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
function About() {
  return (
    <Row id="about" className="p-5">
      <Col xl="12" className="mt-5">
        <h2 className="text-center">เกี่ยวกับ</h2>
        <Row className="mt-5">
          <Col xl="6" className="p-4">
            <Row className="mt-5 text-center ">
              <Col
                xl="6"
                className="mb-3"
                data-aos="zoom-in"
                data-aos-duration="3000"
              >
                <Image
                  style={{ borderRadius: "50px 0px 50px" }}
                  className="m-2 w-100 h-100"
                  src="https://img.freepik.com/free-photo/top-view-electric-cars-parking-lot_23-2148972403.jpg?ga=GA1.1.779750354.1711046832&semt=ais_hybrid"
                  alt="img"
                />
              </Col>
              <Col
                xl="6"
                className="mb-3"
                data-aos="zoom-in"
                data-aos-duration="3000"
              >
                <Image
                  style={{ borderRadius: "50px 0px 50px" }}
                  className="m-2 w-100 h-100"
                  src="https://img.freepik.com/free-photo/full-car-parking-lot-mall_1268-14318.jpg?ga=GA1.1.779750354.1711046832&semt=ais_hybrid"
                  alt="img"
                />
              </Col>

              {/* <Col xl="6" className="mb-3">
                <Image
                  style={{ borderRadius: "50px 0px 50px" }}
                  className="m-2 w-100 h-100"
                  src="https://img.freepik.com/free-photo/top-view-electric-cars-parking-lot_23-2148972403.jpg?ga=GA1.1.779750354.1711046832&semt=ais_hybrid"
                  alt="img"
                />
              </Col>
              <Col xl="6" className="mb-3">
                <Image
                  style={{ borderRadius: "0 50px" }}
                  className="m-2 w-100 h-100"
                  src="https://img.freepik.com/free-photo/full-car-parking-lot-mall_1268-14318.jpg?ga=GA1.1.779750354.1711046832&semt=ais_hybrid"
                  alt="img"
                />
              </Col> */}
            </Row>
          </Col>
          <Col xl="6" className="p-4">
            <Row className="mt-5" data-aos="fade-left" data-aos-duration="3000">
              <h1 className="fw-bold text-uppercase">S.M. Carpark.</h1>
              <h2 className="fs-3 mb-3 fw-normal">
                รับฝากรถสนามบินนครศรีธรรมราช
              </h2>
              <p className="fw-lighter">
                ที่จอดรถที่มีความปลอดภัยสะดวกในการเดินทาง
                <br />
                เปิดบริการ อาทิตย์.- เสาร์.
                <br />
                <b>บริการ ส่ง-รับ ฟรีถึงสนามบิน เปิดรับตลอด 24 ชม.</b>
              </p>
              <h2 />
              <h3 className="mb-3">การบริการ</h3>
              <ul className="m-3">
                <li>รายวัน. 80 บาท</li>
                <li>รายสัปดาห์. 350 บาท</li>
                <li> รายเดือน. 1500 บาท</li>
              </ul>
              <br />
              <br />
            </Row>
          </Col>
        </Row>
      </Col>
    </Row>
  );
}

export default About;
