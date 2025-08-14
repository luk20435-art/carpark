import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";

function Service() {
  return (
    <>
      <Row id="service" className="container-full bg-body-secondary p-5">
        <Col xl="12" className="text-center">
          <Row style={{ display: "flex", justifyContent: "center" }}>
            <Card
              className="m-2 col-md-6"
              style={{
                display: "flex",
                alignItems: "center",
                maxWidth: "41rem",
              }}
              data-aos="fade-right"
              data-aos-duration="3000"
            >
              <Card.Img
                style={{ width: "50%" }}
                variant="top"
                src="https://img.freepik.com/free-photo/3d-car-with-simple-background_23-2150796878.jpg?t=st=1715576548~exp=1715580148~hmac=5b47dea8a5b8fdce0af95000d83187f50da3fe09ab500b7294f0944e61b0c42f&w=1380"
              />
              <Card.Body>
                <Card.Title>รถยนต์</Card.Title>
              </Card.Body>
            </Card>
            <Card
              className="m-2 col-md-6"
              style={{
                display: "flex",
                alignItems: "center",
                maxWidth: "41rem",
              }}
              data-aos="fade-left"
              data-aos-duration="3000"
            >
              <Card.Img
                style={{ width: "50%" }}
                variant="top"
                src="https://s359.kapook.com/r/600/auto/pagebuilder/2bdf78a2-93e4-41c6-b706-41141d6f915d.jpg"
              />
              <Card.Body>
                <Card.Title>รถจักยานยนต์</Card.Title>
              </Card.Body>
            </Card>
          </Row>
        </Col>
      </Row>
    </>
  );
}

export default Service;
