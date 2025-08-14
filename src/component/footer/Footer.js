import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Image from "react-bootstrap/Image";
import Button from "react-bootstrap/Button";

function Footer() {
  window.onscroll = function () {
    scrollFunction();
  };

  const scrollFunction = () => {
    if (
      document.body.scrollTop > 20 ||
      document.documentElement.scrollTop > 20
    ) {
      document.getElementById("btn-to-top").style.display = "block";
    } else {
      document.getElementById("btn-to-top").style.display = "none";
    }
  };

  const topFunction = () => {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  };

  return (
    <>
      <Row id="contact-us" className="container-full bg-body-secondary">
        <Row>
          <Col
            xl="6"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <label style={{ width: "400px" }}>
              <h3 className="p-5">S.M. Carpark</h3>
            </label>
          </Col>
          <Col xl="6">
            <Row className="mt-4">
              <Col xl="4" className="mt-5">
                <h5>เวลาทำการ</h5>
                <p>
                  จันทร์-ศุกร์ <br />
                  09:00น.- 18:00 น.
                </p>
              </Col>
              <Col xl="4" className="mt-5">
                <h5>ติดต่อ</h5>
                <p>
                  Tel. : 094 339 9299 <br />
                  Email : SMcarpark@gmail.com <br />
                  Facebook : S.M. Carpark
                </p>
              </Col>
              <Col xl="4" className="mt-5">
                <h5>สถานที่รับฝากรถ</h5>
                <p>
                  105 2 ตำบล ท่างิ้ว <br />
                  อำเภอเมืองนครศรีธรรมราช
                  <br />
                  นครศรีธรรมราช
                  <br />
                  80280
                </p>
              </Col>
            </Row>
          </Col>
        </Row>
        <Row>
          <Col
            xl="6"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <p style={{ width: "307px" }}>
              version 0.1.0 <br />
              s.m. carpark &copy; copyright
            </p>
          </Col>
          <Col xl="6">
            <Col
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <h5>follow : </h5>
              <label
                style={{
                  width: "100px",
                  display: "flex",
                  alignItems: "center",
                  flexDirection: "row",
                }}
              >
                <Image src="face.png" style={{ width: "60%" }} />
                <Image src="tik.png" style={{ width: "41%" }} />
                <Image src="line.png" style={{ width: "30%" }} />
              </label>
            </Col>

            {/* <Col className="tik" href="Header.js">
            <Image src="tik.png"></Image>
          </Col>
          <div className="lin" href="Header.js">
            <Image src="line.png"></Image>
          </div> */}
          </Col>
        </Row>
      </Row>
      <Button id="btn-to-top" onClick={() => topFunction()}>
        Top
      </Button>
    </>
  );
}

export default Footer;
