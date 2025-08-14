import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Button from "react-bootstrap/Button";
import { useState, useEffect } from "react";
import axios from "axios";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import Alert from "react-bootstrap/Alert";
import Datetime from "react-datetime";
import Spinner from "react-bootstrap/Spinner";

import "react-datetime/css/react-datetime.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Swal from "sweetalert2";

function Carpark(props) {
  const [profile, setProfile] = useState(
    JSON.parse(sessionStorage.getItem("profile"))
  );
  const [userId, setUserId] = useState("");
  const [token, setToken] = useState(props.token);
  const [parkingSlots, setParkingSlots] = useState(Array(20).fill(false)); // เริ่มต้นด้วย 20 ล็อคที่ว่าง
  const [reservs, setReservs] = useState([]);
  const [isReserv, setISReserv] = useState([]);
  const [carparks, setCarparks] = useState([]);
  const [isReservDate, setIsReservDate] = useState("");
  const [reservDate, setReservDate] = useState("");
  const [isDepositorName, setIsDepositorName] = useState("");
  const [depositorName, setDepositorName] = useState("");
  const [isDepositorPhone, setIsDepositorPhone] = useState("");
  const [depositorPhone, setDepositorPhone] = useState("");
  const [isEmail, setIsEmail] = useState("");
  const [email, setEmail] = useState("");
  const [isCarType, setIsCarType] = useState("");
  const [carType, setCarType] = useState("");
  const [isCarColor, setIsCarColor] = useState("");
  const [carColor, setCarColor] = useState("");
  const [isCarNum, setIsCarNum] = useState("");
  const [carNum, setCarNum] = useState("");
  const [isCarName, setIsCarName] = useState("");
  const [carName, setCarName] = useState("");

  const toggleSlot = (index) => {
    const updatedSlots = [...parkingSlots];
    updatedSlots[index] = !updatedSlots[index];
    setParkingSlots(updatedSlots);
  };

  const getAllCarpark = () => {
    const url = "http://localhost:3000/carparks/all";
    const Header = { "Content-Type": "application/json" };
    axios
      .get(url, Header)
      .then(function (response) {
        setCarparks(response.data);
      })
      .catch(function (error) {
        console.log("error", error);
      });
  };

  const postAllReserv = (body) => {
    const url = "http://localhost:3000/reservs/booking";
    const Header = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };

    axios
      .post(url, body, Header)
      .then(function (response) {
        Swal.fire({
          position: "top-center",
          icon: "success",
          title: "บันทึกสำเร็จ",
          showConfirmButton: true,
          confirmButtonText: "กลับไปหน้ารายการ"
          // timer: 1500
        }).then((result) => {
          if (result.isConfirmed) {
            // window.location.href = "Carpark.js";
          }
        });
      })
      .catch(function (error) {
        console.log("error", error);
      });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (token === null) {
      setSwalAlert("กรุณาเข้าสู่ระบบ", "warning");
    } else {
      if (reservDate === "") {
        console.log("reservDate", reservDate);
        setIsReservDate(true);
      } else if (depositorName === "") {
        setIsDepositorName(true);
      } else if (depositorPhone === "") {
        setIsDepositorPhone(true);
      } else if (email === "") {
        setIsEmail(true);
      } else if (carName === "") {
        setIsCarName(true);
      } else if (carType === "") {
        setIsCarType(true);
      } else if (carColor === "") {
        setIsCarColor(true);
      } else if (carNum === "") {
        setIsCarNum(true);
      } else if (carparkId === undefined) {
        setSwalAlert("กรุณาเลือกที่จอดรถ", "warning");
      } else {
        const body = {
          reservDate: reservDate,
          depositorName: depositorName,
          depositorPhone: depositorPhone,
          email: email,
          carName: carName,
          carType: carType,
          carColor: carColor,
          carNum: carNum,
          process: 0,
          carparkId: carparkId,
          usercreated: userId
        };
        console.log("body", body);
        Swal.fire({
          position: "top-center",
          icon: "warning",
          title: "คุณต้องการจอง หรือไม่",
          showCancelButton: true,
          cancelButtonText: "ปิดหน้างต่าง",
          cancelButtonColor: "#d33",
          confirmButtonColor: "#3085d6",
          confirmButtonText: "ยื่นยันการจอง"
          // timer: 1500
        }).then((result) => {
          if (result.isConfirmed) {
            postAllReserv(body);
          }
        });
      }
    }
  };

  const setSwalAlert = (title, color) => {
    Swal.fire({
      position: "top-center",
      icon: color,
      title: title,
      confirmButtonText: "ตกลง"
    });
  };

  const handleReservDate = (value) => {
    setReservDate(value);
    if (reservDate != "" && isReservDate) {
      setIsReservDate(false);
    }
  };

  const handleDepositorName = (value) => {
    setDepositorName(value);
    if (depositorName != "" && isDepositorName) {
      setIsDepositorName(false);
    }
  };

  const handleDepositorPhone = (value) => {
    setDepositorPhone(value);
    if (depositorPhone != "" && isDepositorPhone) {
      setIsDepositorPhone(false);
    }
  };

  const handleEmail = (value) => {
    setEmail(value);
    if (email != "" && isEmail) {
      setIsEmail(false);
    }
  };

  const handleCarName = (value) => {
    setCarName(value);
    if (carName != "" && isCarName) {
      setIsCarName(false);
    }
  };

  const handleCarType = (value) => {
    setCarType(value);
    if (carType != "" && isCarType) {
      setIsCarType(false);
    }
  };

  const handleCarColor = (value) => {
    setCarColor(value);
    if (carColor != "" && isCarColor) {
      setIsCarColor(false);
    }
  };

  const handleCarNum = (value) => {
    setCarNum(value);
    if (carNum != "" && isCarNum) {
      setIsCarNum(false);
    }
  };

  const [carparkId, setCarparkId] = useState();
  const [boxColor, setBoxColor] = useState("#fff");
  const [loading, setLoading] = useState(false);

  const handleClickSelectCarpark = (carpark) => {
    if (carparkId != carpark.carparkId) {
      setLoading(true);
      setBoxColor("#f1f1f1");
      setCarparkId(carpark.carparkId);
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    }
  };

  useEffect(() => {
    getAllCarpark();
    if (profile) {
      setDepositorName(profile?.userLastname);
      setDepositorPhone(profile?.tel);
      setEmail(profile?.email);
      setUserId(profile?.userId);
    }
  }, []);

  return (
    <>
      <Col className="container mt-3 mb-5 car">
        <Form onSubmit={handleSubmit} role="form">
          <Row className="row">
            <Col xl="12">
              <h2 className="text-center mt-5 mb-5">กรอกข้อมูลการจอง</h2>
            </Col>
          </Row>
          <Row className="mb-3 justify-content-center">
            <Form.Group as={Col} md="4" controlId="formBasicDate">
              <Form.Label>เลือกวันที่และเวลาจอง</Form.Label>
              <Datetime
                type="date"
                dateFormat="YYYY-MM-DD"
                timeFormat="HH:mm"
                value={reservDate}
                onChange={handleReservDate}
                inputProps={{
                  className: "form-control",
                  placeholder: "เลือกวันที่และเวลาจอง"
                }}
              />
              {isReservDate && (
                <small style={{ color: "red" }}>
                  กรุณาเลือกวันที่และเวลาจอง
                </small>
              )}
            </Form.Group>

            <Form.Group as={Col} md="4">
              <Form.Label>ชื่อ-นามสกุล</Form.Label>
              <Form.Control
                type="text"
                placeholder="ชื่อ-นามสกุล"
                onChange={(e) => handleDepositorName(e.target.value)}
                defaultValue={depositorName}
              />
              {isDepositorName && (
                <small style={{ color: "red" }}>กรุณากรอกข้อมูลชื่อ</small>
              )}
            </Form.Group>
          </Row>
          <Row className="mb-3 justify-content-center">
            <Form.Group as={Col} md="4" controlId="validationCustom01">
              <Form.Label>เบอร์โทรศัพท์</Form.Label>
              <Form.Control
                type="number"
                placeholder="เบอร์โทรศัพท์"
                defaultValue={depositorPhone}
                onChange={(e) => handleDepositorPhone(e.target.value)}
              />
              {isDepositorPhone && (
                <small style={{ color: "red" }}>
                  กรุณากรอกข้อมูลเบอร์โทรศัพท์
                </small>
              )}
            </Form.Group>

            <Form.Group as={Col} md="4">
              <Form.Label>อีเมล</Form.Label>
              <Form.Control
                type="email"
                placeholder="อีเมล"
                value={email}
                onChange={(e) => handleEmail(e.target.value)}
              />
              {isEmail && (
                <small style={{ color: "red" }}>กรุณากรอกข้อมูลอีเมล</small>
              )}
            </Form.Group>
          </Row>
          <Row className="mb-4 justify-content-center">
            <Form.Group as={Col} md="4" controlId="validationCustom01">
              <Form.Label>ยีห้อรถ</Form.Label>
              <Form.Control
                type="text"
                placeholder="ยีห้อรถ"
                value={carName}
                onChange={(e) => handleCarName(e.target.value)}
              />
              {isCarName && (
                <small style={{ color: "red" }}>กรุณากรอกข้อมูลยีห้อรถ</small>
              )}
            </Form.Group>

            <Form.Group as={Col} md="4">
              <Form.Label>ประเภทรถ</Form.Label>
              <Form.Select
                aria-label="Default select example"
                onChange={(e) => handleCarType(e.target.value)}
              >
                <option>ประเภทรถ</option>
                <option value="รถยนต์">รถยนต์</option>
                <option value="รถจักยานยนต์">รถจักยานยนต์</option>
              </Form.Select>
              {isCarType && (
                <small style={{ color: "red" }}>กรุณากรอกข้อมูลประเภทรถ</small>
              )}
            </Form.Group>
          </Row>
          <Row className="mb-4 justify-content-center">
            <Form.Group as={Col} md="4" controlId="validationCustom01">
              <Form.Label>สีรถ</Form.Label>
              <Form.Control
                type="text"
                placeholder="สีรถ"
                value={carColor}
                onChange={(e) => handleCarColor(e.target.value)}
              />
              {isCarColor && (
                <small style={{ color: "red" }}>กรุณากรอกข้อมูลสีรถ</small>
              )}
            </Form.Group>

            <Form.Group as={Col} md="4">
              <Form.Label>ป้ายทะเบียน</Form.Label>
              <Form.Control
                type="text"
                placeholder="ป้ายทะเบียนรถ"
                value={carNum}
                onChange={(e) => handleCarNum(e.target.value)}
              />
              {isCarNum && (
                <small style={{ color: "red" }}>
                  กรุณากรอกข้อมูลป้ายทะเบียน
                </small>
              )}
            </Form.Group>
          </Row>
          <Row>
            <Col xl="12" className="text-center mt-4">
              <h2>สถานะล็อคที่จอดรถ</h2>
              <hr />
            </Col>
          </Row>
          <Row>
            <Col xl="12">
              <Row>
                {carparks.map((carpark, index) => (
                  <Col
                    xl="3"
                    className="mb-3"
                    key={carpark.carparkId}
                    data-aos="fade-up"
                    data-aos-duration="3000"
                  >
                    <Card
                      style={{
                        backgroundColor:
                          carparkId === carpark.carparkId ? boxColor : ""
                      }}
                    >
                      <Card.Body>
                        <Card.Title>
                          {carpark.carparkName ? carpark.carparkName : ""}
                        </Card.Title>
                        <Card.Text>
                          {carpark.process === 0 ? (
                            <Alert variant="success">สถานะที่จอด : ว่าง</Alert>
                          ) : (
                            <Alert variant="warning">
                              สถานะที่จอด : ไม่ว่าง
                            </Alert>
                          )}
                        </Card.Text>
                        {carpark.process === 0 ? (
                          <Button
                            variant="primary"
                            onClick={() => handleClickSelectCarpark(carpark)}
                          >
                            {loading && carparkId === carpark.carparkId ? (
                              <Spinner animation="grow" size="sm" />
                            ) : (
                              ""
                            )}
                            {carparkId === carpark.carparkId
                              ? "กำลังเลือก"
                              : "เลือก"}
                          </Button>
                        ) : (
                          <Button variant="primary" disabled>
                            เลือก
                          </Button>
                        )}

                        <label style={{ float: "right" }}>
                          {carpark.zone?.zoneName ? carpark.zone?.zoneName : ""}
                        </label>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
          <Row className="p-5">
            <Col xl="12" className="text-center">
              <Button
                variant="success"
                type="submit"
                style={{ width: "200px", padding: "13px" }}
              >
                จองเลย
              </Button>
            </Col>
          </Row>
        </Form>
      </Col>
    </>
  );
}

export default Carpark;
