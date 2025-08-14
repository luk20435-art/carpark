import { React, useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import Swal from "sweetalert2";
import axios from "axios";
import Dropdown from "react-bootstrap/Dropdown";
import Col from "react-bootstrap/Col";
import Tab from "react-bootstrap/Tab";
import Accordion from "react-bootstrap/Accordion";
import Alert from "react-bootstrap/Alert";
import Badge from "react-bootstrap/Badge";

function Header(props) {
  const [profile, setProfile] = useState(
    JSON.parse(sessionStorage.getItem("profile"))
  );

  const [userId, setUserId] = useState("");
  const [token, setToken] = useState(sessionStorage.getItem("token"));

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [loginShow, setLoginShow] = useState(false);
  const handleLoginClose = () => setLoginShow(false);
  const handleLoginShow = () => setLoginShow(true);

  const [profileShow, setProfileShow] = useState(false);
  const handleProfileClose = () => setProfileShow(false);
  const handleProfileShow = () => {
    setProfileShow(true);
    setEmail(profile?.email);
    setNameLasname(profile?.nameLasname);
    setTel(profile?.tel);
    setUserName(profile?.userName);
    setUserId(profile?.userId);
  };

  const [bookingShow, setBookingShow] = useState(false);
  const handleBookingClose = () => setBookingShow(false);
  const handleBookingShow = () => {
    setBookingShow(true);
    loadReservsAll();
    console.log("reservs", reservs);
    loadParkOdersAll();
    console.log("parkOders", parkOders);
  };

  const [isNameLasname, setIsNameLasname] = useState("");
  const [nameLasname, setNameLasname] = useState("");
  const [isEmail, setIsEmail] = useState("");
  const [email, setEmail] = useState("");
  const [isTel, setIsTel] = useState("");
  const [tel, setTel] = useState("");
  const [isUserName, setIsUserName] = useState("");
  const [userName, setUserName] = useState("");
  const [isPassword, setIsPassword] = useState("");
  const [password, setPassword] = useState("");
  const [isConfrimPassword, setIsConfrimPassword] = useState("");
  const [confrimPassword, setConfrimPassword] = useState("");
  const [isCheckConfrimPassword, setIsCheckConfrimPassword] = useState("");

  const [isLoginUserName, setIsLoginUserName] = useState("");
  const [loginUserName, setLoginUserName] = useState("");
  const [isLoginPassword, setIsLoginPassword] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [reservs, setReservs] = useState([]);
  const [parkOders, setParkOders] = useState([]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (nameLasname === "") {
      setIsNameLasname(true);
    } else if (email === "") {
      setIsEmail(true);
    } else if (tel === "") {
      setIsTel(true);
    } else if (userName === "") {
      setIsUserName(true);
    } else if (password === "") {
      setIsPassword(true);
    } else if (confrimPassword === "") {
      setIsConfrimPassword(true);
    } else if (password != confrimPassword) {
      setIsCheckConfrimPassword(true);
    } else {
      const body = {
        userLastname: nameLasname,
        email: email,
        tel: tel,
        userName: userName,
        password: password,
        userType: "0"
      };
      console.log("body", body);
      Swal.fire({
        position: "top-center",
        icon: "warning",
        title: "แจ้งเตือน",
        text: "คุณต้องการสมัครสมาชิก หรือไม่",
        showCancelButton: true,
        cancelButtonText: "ปิดหน้างต่าง",
        cancelButtonColor: "#d33",
        confirmButtonColor: "#3085d6",
        confirmButtonText: "ยื่นยันสมัครสมาชิก"
      }).then((result) => {
        if (result.isConfirmed) {
          postRegister(body);
        }
      });
    }
  };

  const handleProfileSubmit = (event) => {
    event.preventDefault();
    if (nameLasname === "") {
      setIsNameLasname(true);
    } else if (email === "") {
      setIsEmail(true);
    } else if (tel === "") {
      setIsTel(true);
    } else {
      const body = {
        userLastname: nameLasname,
        email: email,
        tel: tel
      };
      console.log("body", body);
      Swal.fire({
        position: "top-center",
        icon: "warning",
        title: "แจ้งเตือน",
        text: "คุณต้องการแก้ไขข้อมูล หรือไม่",
        showCancelButton: true,
        cancelButtonText: "ปิดหน้างต่าง",
        cancelButtonColor: "#d33",
        confirmButtonColor: "#3085d6",
        confirmButtonText: "ยื่นยัน"
      }).then((result) => {
        if (result.isConfirmed) {
          postUpdateProfile(body);
        }
      });
    }
  };

  const handleLoginSubmit = (event) => {
    event.preventDefault();
    if (loginUserName === "") {
      setIsLoginUserName(true);
    } else if (loginPassword === "") {
      setIsLoginPassword(true);
    } else {
      const body = {
        userName: loginUserName,
        password: loginPassword
      };
      postLogin(body);
    }
  };

  const postUpdateProfile = (body) => {
    const url = "http://localhost:3000/users/profile/" + userId;
    const Header = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
    axios
      .put(url, body, Header)
      .then(function (response) {
        console.log(response.data);
        if (response.data.messege != "ชื่อผู้ใช้งานซ้ำ กรุณาลองอีกครั้ง") {
          Swal.fire({
            position: "top-center",
            icon: "success",
            title: "แก้ไขข้อมูลสำเร็จ",
            showConfirmButton: true,
            confirmButtonText: "กลับไปหน้ารายการ"
          }).then((result) => {
            if (result.isConfirmed) {
              setShow(false);
              sessionStorage.setItem("profile", JSON.stringify(response.data));
              window.location.reload();
            }
          });
        } else {
          setSwalAlert(response.data.messege, "warning");
        }
      })
      .catch(function (error) {
        console.log("error", error);
      });
  };

  const postRegister = (body) => {
    const url = "http://localhost:3000/users/register";
    const Header = { "Content-Type": "application/json" };
    axios
      .post(url, body, Header)
      .then(function (response) {
        console.log(response.data);
        if (response.data.messege != "ชื่อผู้ใช้งานซ้ำ กรุณาลองอีกครั้ง") {
          Swal.fire({
            position: "top-center",
            icon: "success",
            title: "สมัครสมาชิกสำเร็จ",
            showConfirmButton: true,
            confirmButtonText: "กลับไปหน้ารายการ"
          }).then((result) => {
            if (result.isConfirmed) {
              setShow(false);
            }
          });
        } else {
          setSwalAlert(response.data.messege, "warning");
        }
      })
      .catch(function (error) {
        console.log("error", error);
      });
  };

  const postLogin = (body) => {
    const url = "http://localhost:3000/auth/login";
    const Header = { "Content-Type": "application/json" };
    axios
      .post(url, body, Header)
      .then(function (response) {
        if (response.data.token != "") {
          Swal.fire({
            position: "top-center",
            icon: "success",
            title: "เข้าสู่ระบบสำเร็จ",
            showConfirmButton: true,
            confirmButtonText: "ตกลง"
          }).then((result) => {
            if (result.isConfirmed) {
              sessionStorage.setItem("token", response.data.token);
              sessionStorage.setItem(
                "profile",
                JSON.stringify(response.data.profile)
              );

              window.location.reload();
            }
          });
        } else {
          setSwalAlert(response.data.messege, "warning");
        }
      })
      .catch(function (error) {
        console.log("error", error.status);
        if (error.status === 401) {
          setSwalAlert(
            "บัญชีผู้ใช้ หรือรหัสผ่านไม่ถูกต้อง กรุณาลองใหม่่อีกครั้ง",
            "warning"
          );
        } else {
          setSwalAlert("เกิดข้อผิดพลาด กรุณาลองใหม่่อีกครั้ง", "warning");
        }
      });
  };

  const setSwalAlert = (title, color) => {
    Swal.fire({
      position: "top-center",
      icon: color,
      title: title,
      confirmButtonText: "ตกลง"
    });
  };

  const handleNameLasname = (value) => {
    setNameLasname(value);
    if (nameLasname != "" && isNameLasname) {
      setIsNameLasname(false);
    }
  };

  const handleEmail = (value) => {
    setEmail(value);
    if (email != "" && isEmail) {
      setIsEmail(false);
    }
  };

  const handleTel = (value) => {
    setTel(value);
    if (tel != "" && isTel) {
      setIsTel(false);
    }
  };

  const handleUserName = (value) => {
    setUserName(value);
    if (tel != "" && isTel) {
      setIsUserName(false);
    }
  };

  const handlePassword = (value) => {
    setPassword(value);
    if (password != "" && isPassword) {
      setIsPassword(false);
    }
  };

  const handleConfrimPassword = (value) => {
    setConfrimPassword(value);
    if (confrimPassword != "" && isConfrimPassword) {
      setIsConfrimPassword(false);
    }
  };

  const handleLoginUserName = (value) => {
    setLoginUserName(value);
    if (loginUserName != "" && isLoginUserName) {
      setIsLoginUserName(false);
    }
  };

  const handleLoginPassword = (value) => {
    setLoginPassword(value);
    if (loginPassword != "" && isLoginPassword) {
      setIsLoginPassword(false);
    }
  };

  const handleLogout = () => {
    Swal.fire({
      position: "top-center",
      icon: "warning",
      title: "แจ้งเตือน",
      text: "ต้องการออกจากระบบ หรือไม่?",
      showConfirmButton: true,
      confirmButtonText: "ตกลง"
    }).then((result) => {
      if (result.isConfirmed) {
        sessionStorage.clear();
        window.location.reload();
      }
    });
  };

  const loadReservsAll = () => {
    const url = "http://localhost:3000/reservs/users/" + profile?.userId;
    const Header = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
    axios
      .get(url, Header)
      .then(function (response) {
        if (response.data != "") {
          setReservs(response.data);
        }
      })
      .catch(function (error) {
        console.log("error", error.status);
      });
  };

  const loadParkOdersAll = () => {
    const url = "http://localhost:3000/parkoders/users/" + profile?.userId;
    const Header = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };

    axios
      .get(url, Header)
      .then(function (response) {
        if (response.data != "") {
          setParkOders(response.data);
        }
      })
      .catch(function (error) {
        console.log("error", error.status);
      });
  };

  const convertToGMT7 = (dateString) => {
    // แปลง string เป็น Date object
    const date = new Date(dateString);
    // แปลงเวลาเป็น Timezone GMT+7
    const options = {
      timeZone: "Asia/Bangkok", // GMT+7
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    };
    // ใช้ toLocaleString เพื่อแปลงเวลา
    const convertedDate = date.toLocaleString("en-GB", options);
    return convertedDate;
  };

  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container fluid>
          <Navbar.Brand className="img" href="home">
            <img src="one.png" />
          </Navbar.Brand>
          <Nav href="Header.js" className="text-uppercase park">
            <p>S.M. Carpark</p>
          </Nav>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="me-auto mt2"
              style={{
                maxHeight: "177px",
                width: "84%",
                display: "flex",
                justifyContent: "flex-end"
              }}
              navbarScroll
            >
              <Nav.Link href="#home">หน้าแรก</Nav.Link>
              <Nav.Link href="#service">บริการ</Nav.Link>
              <Nav.Link href="#reserve">การจอง</Nav.Link>
              <Nav.Link href="#about">เกี่ยวกับ</Nav.Link>
              <Nav.Link href="#contact-us">ติดต่อเรา</Nav.Link>
              {token === null ? (
                <>
                  <Nav.Link href="#" onClick={handleShow}>
                    สมัครสมาชิก
                  </Nav.Link>
                  <Nav.Link href="#" onClick={handleLoginShow}>
                    เข้าสู่ระบบ
                  </Nav.Link>
                </>
              ) : (
                <>
                  <Nav.Link href="#">
                    <Dropdown>
                      <Dropdown.Toggle variant="success" id="dropdown-basic">
                        <i className="bi bi-person"></i>{" "}
                        {profile.userLastname ? profile.userLastname : ""}
                      </Dropdown.Toggle>

                      <Dropdown.Menu>
                        <Dropdown.Item onClick={handleProfileShow}>
                          <i class="bi bi-pencil-square"></i> ข้อมูลส่วนตัว
                        </Dropdown.Item>
                        <Dropdown.Divider />
                        <Dropdown.Item onClick={handleBookingShow}>
                          <i class="bi bi-list-check"></i> การจอง
                        </Dropdown.Item>
                        <Dropdown.Divider />
                        <Dropdown.Item onClick={handleLogout}>
                          <i class="bi bi-box-arrow-in-right"></i> ออกจากระบบ
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </Nav.Link>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Modal size="lg" show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>ลงทะเบียน/สมัครสมาชิก</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit} role="form">
          <Modal.Body>
            <Row className="mb-3 justify-content-center">
              <Form.Group md="4" className="mb-3">
                <Form.Label>ชื่อ-นามสกุล</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="ระบุชื่อ-นามสกุล"
                  onChange={(e) => handleNameLasname(e.target.value)}
                />
                {isNameLasname && (
                  <small style={{ color: "red" }}>ระบุชื่อ-นามสกุล</small>
                )}
              </Form.Group>
              <Form.Group md="4" className="mb-3">
                <Form.Label>อีเมล</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="ระบุอีเมล"
                  onChange={(e) => handleEmail(e.target.value)}
                />
                {isEmail && <small style={{ color: "red" }}>ระบุอีเมล</small>}
              </Form.Group>
              <Form.Group md="4" className="mb-3">
                <Form.Label>เบอร์โทรศัพท์</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="ระบุเบอร์โทรศัพท์"
                  onChange={(e) => handleTel(e.target.value)}
                />
                {isTel && (
                  <small style={{ color: "red" }}>ระบุเบอร์โทรศัพท์</small>
                )}
              </Form.Group>
            </Row>
            <Row className="mb-3 justify-content-center">
              <Form.Group md="4" className="mb-2">
                <Form.Label>
                  <strong>บัญชีผู้ใช้งาน</strong>
                </Form.Label>
              </Form.Group>
            </Row>
            <Row className="mb-3 justify-content-center">
              <Form.Group md="4" className="mb-3">
                <Form.Label>ชื่อบัญชีผู้ใช้งาน</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="ระบุชื่อบัญชีผู้ใช้งาน"
                  onChange={(e) => handleUserName(e.target.value)}
                />
                {isUserName && (
                  <small style={{ color: "red" }}>ระบุชื่อบัญชีผู้ใช้งาน</small>
                )}
              </Form.Group>
              <Form.Group md="4" className="mb-3">
                <Form.Label>รหัสผ่าน</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="ระบุรหัสผ่าน"
                  onChange={(e) => handlePassword(e.target.value)}
                />
                {isPassword && (
                  <small style={{ color: "red" }}>ระบุรหัสผ่าน</small>
                )}
              </Form.Group>
              <Form.Group md="4" className="mb-3">
                <Form.Label>ยื่นหัสผ่าน</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="ระบุรหัสผ่าน"
                  onChange={(e) => handleConfrimPassword(e.target.value)}
                />
                {isConfrimPassword && (
                  <small style={{ color: "red" }}>ระบุรหัสผ่าน</small>
                )}
                {isCheckConfrimPassword && (
                  <small style={{ color: "red" }}>รหัสผ่านไม่ตรงกัน</small>
                )}
              </Form.Group>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              ปิดหน้างต่าง
            </Button>
            <Button type="submit" variant="primary">
              สมัคร
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      <Modal size="lg" show={profileShow} onHide={handleProfileClose}>
        <Modal.Header closeButton>
          <Modal.Title>
            <i class="bi bi-pencil-square"></i> ข้อมูลส่วนตัว
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleProfileSubmit} role="form">
          <Modal.Body>
            <Row className="mb-3 justify-content-center">
              <Form.Group md="4" className="mb-3">
                <Form.Label>ชื่อ-นามสกุล {nameLasname}</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="ระบุชื่อ-นามสกุล"
                  onChange={(e) => handleNameLasname(e.target.value)}
                  defaultValue={
                    profile?.userLastname ? profile?.userLastname : ""
                  }
                />
                {isNameLasname && (
                  <small style={{ color: "red" }}>ระบุชื่อ-นามสกุล</small>
                )}
              </Form.Group>
              <Form.Group md="4" className="mb-3">
                <Form.Label>อีเมล</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="ระบุอีเมล"
                  onChange={(e) => handleEmail(e.target.value)}
                  defaultValue={profile?.email ? profile?.email : ""}
                />
                {isEmail && <small style={{ color: "red" }}>ระบุอีเมล</small>}
              </Form.Group>
              <Form.Group md="4" className="mb-3">
                <Form.Label>เบอร์โทรศัพท์</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="ระบุเบอร์โทรศัพท์"
                  onChange={(e) => handleTel(e.target.value)}
                  defaultValue={profile?.tel ? profile?.tel : ""}
                />
                {isTel && (
                  <small style={{ color: "red" }}>ระบุเบอร์โทรศัพท์</small>
                )}
              </Form.Group>
            </Row>
            <Row className="mb-3 justify-content-center">
              <Form.Group md="4" className="mb-2">
                <Form.Label>
                  <strong>บัญชีผู้ใช้งาน</strong>
                </Form.Label>
              </Form.Group>
            </Row>
            <Row className="mb-3 justify-content-center">
              <Form.Group md="4" className="mb-3">
                <Form.Label>ชื่อบัญชีผู้ใช้งาน</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="ระบุชื่อบัญชีผู้ใช้งาน"
                  onChange={(e) => handleUserName(e.target.value)}
                  defaultValue={profile?.userName ? profile?.userName : ""}
                  readOnly={true}
                  disabled={true}
                />
                {isUserName && (
                  <small style={{ color: "red" }}>ระบุชื่อบัญชีผู้ใช้งาน</small>
                )}
              </Form.Group>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleProfileClose}>
              ปิดหน้างต่าง
            </Button>
            <Button type="submit" variant="primary">
              แก้ไข
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      <Modal size="lg" show={bookingShow} onHide={handleBookingClose}>
        <Modal.Header closeButton>
          <Modal.Title>
            <i class="bi bi-list-check"></i> ข้อมูลการจอง
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row className="mb-3">
            <Tab.Container id="left-tabs-example" defaultActiveKey="first">
              <Row>
                <Col sm={3}>
                  <Nav variant="pills" className="flex-column">
                    <Nav.Item>
                      <Nav.Link eventKey="first" style={{ fontSize: "medium" }}>
                        <i class="bi bi-card-checklist"></i> การจอง
                      </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link
                        eventKey="second"
                        style={{ fontSize: "medium" }}
                      >
                        <i class="bi bi-p-circle"></i> การจอด
                      </Nav.Link>
                    </Nav.Item>
                  </Nav>
                </Col>
                <Col sm={9}>
                  <Tab.Content>
                    <Tab.Pane eventKey="first">
                      <label>จอง</label>
                      <Row className="mt-3">
                        <Accordion defaultActiveKey="0">
                          {reservs.map((reserv, index) => (
                            <Accordion.Item eventKey={index}>
                              <Accordion.Header>
                                ป้ายทะเบียนรถ : {reserv?.car?.carNum} ,
                                ชื่อที่จอดรถ : {reserv?.carpark?.carparkName}
                              </Accordion.Header>
                              <Accordion.Body>
                                <Row className="mb-2">
                                  <Col lg="12">
                                    <Alert variant="primary">
                                      <p>
                                        <strong>
                                          <i class="bi bi-record"></i> การจอง
                                        </strong>
                                        <hr />
                                      </p>
                                      วันที่จอง :
                                      {convertToGMT7(reserv?.reservDate)} น.
                                      <br />
                                      ชื่อที่จอดรถ :{" "}
                                      {reserv?.carpark?.carparkName}
                                      <br />
                                      สถานะ :{" "}
                                      {reserv?.process == 0 ? (
                                        <>
                                          <Badge color="info" pill>
                                            จอง
                                          </Badge>
                                        </>
                                      ) : (
                                        ""
                                      )}
                                      {reserv?.process == 1 ? (
                                        <>
                                          <Badge color="primary" pill>
                                            กำลังจอด
                                          </Badge>
                                        </>
                                      ) : (
                                        ""
                                      )}
                                      {reserv?.process == 2 ? (
                                        <>
                                          <Badge color="success" pill>
                                            รับรถ
                                          </Badge>
                                        </>
                                      ) : (
                                        ""
                                      )}
                                    </Alert>
                                  </Col>
                                </Row>
                                <Row className="mb-2">
                                  <Col lg="12">
                                    <Alert variant="primary">
                                      <p>
                                        <strong>
                                          <i class="bi bi-record"></i>{" "}
                                          รายละเอียดข้อมูลผู้ฝาก
                                        </strong>
                                        <hr />
                                      </p>
                                      ชื่อผู้ฝาก :{" "}
                                      {reserv?.depositor?.depositorName}
                                      <br />
                                      เบอร์โทรศัพท์ :{" "}
                                      {reserv?.depositor?.depositorPhone}
                                      <br />
                                      อีเมล : {reserv?.depositor?.email}
                                    </Alert>
                                  </Col>
                                </Row>
                                <Row className="mb-2">
                                  <Col lg="12">
                                    <Alert variant="primary">
                                      <p>
                                        <strong>
                                          <i class="bi bi-record"></i>{" "}
                                          รายละเอียดข้อมูลรถ
                                        </strong>
                                        <hr />
                                      </p>
                                      ยีห้อรถ : {reserv?.car?.carName}
                                      <br />
                                      ป้ายทะเบียนรถ : {reserv?.car?.carNum}
                                      <br />
                                      สีรถ : {reserv?.car?.carColor}
                                      <br />
                                      ประเภทรถ : {reserv?.car?.carType}
                                    </Alert>
                                  </Col>
                                </Row>
                                <Row className="mb-2">
                                  <Col lg="12">
                                    <Alert variant="primary">
                                      <p>
                                        <strong>
                                          <i class="bi bi-record"></i>{" "}
                                          รายละเอียดข้อมูลสถานที่จอดรถ
                                        </strong>
                                        <hr />
                                      </p>
                                      ชื่อที่จอดรถ :{" "}
                                      {reserv?.carpark?.carparkName}
                                    </Alert>
                                  </Col>
                                </Row>
                              </Accordion.Body>
                            </Accordion.Item>
                          ))}
                        </Accordion>
                      </Row>
                    </Tab.Pane>
                    <Tab.Pane eventKey="second">
                      <label>จอด</label>
                      <Row className="mt-3">
                        <Accordion defaultActiveKey="0">
                          {parkOders.map((parkOder, index) => (
                            <Accordion.Item eventKey={index}>
                              <Accordion.Header>
                                ป้ายทะเบียนรถ : {parkOder?.carNum} ,
                                ชื่อที่จอดรถ :{" "}
                                {parkOder?.reservs?.carpark?.carparkName}
                              </Accordion.Header>
                              <Accordion.Body>
                                <Row className="mb-2">
                                  <Col lg="12">
                                    <Alert variant="primary">
                                      <p>
                                        <strong>
                                          <i class="bi bi-record"></i> ราคา
                                        </strong>
                                        <hr />
                                      </p>
                                      <p>
                                        ราคา{" "}
                                        <strong>
                                          {" "}
                                          {parkOder?.price
                                            ? parkOder?.price
                                            : 0}{" "}
                                        </strong>
                                        (บาท/
                                        {parkOder?.parkingType
                                          ? parkOder?.parkingType
                                          : ""}
                                        )
                                        <br />
                                        จำนวนวันจอด{" "}
                                        <strong>
                                          {parkOder?.days ? parkOder?.days : 0}{" "}
                                          วัน{" "}
                                        </strong>
                                        <strong>
                                          {" "}
                                          {parkOder?.hours
                                            ? parkOder?.hours
                                            : 0}
                                        </strong>{" "}
                                        ชั่วโมง{" "}
                                        <strong>
                                          {parkOder?.minutes
                                            ? parkOder?.minutes
                                            : 0}{" "}
                                        </strong>
                                        นาที
                                      </p>
                                      <h5>
                                        รวม{" "}
                                        {parkOder?.total ? parkOder?.total : 0}{" "}
                                        บาท
                                      </h5>
                                    </Alert>
                                    <Alert variant="primary">
                                      <p>
                                        <strong>
                                          <i class="bi bi-record"></i> การจอง
                                        </strong>
                                        <hr />
                                      </p>
                                      ประเภทจอด : {parkOder?.parkingType}
                                      <br />
                                      วันที่จอง :
                                      {convertToGMT7(
                                        parkOder?.reservs?.reservDate
                                      )}{" "}
                                      น.
                                      <br />
                                      วันที่จอด :{" "}
                                      {convertToGMT7(parkOder?.parkDateIn)}{" "}
                                      <br />
                                      วันที่รับรถ :
                                      {parkOder?.parkDateOut != null ? ( 
                                          convertToGMT7(
                                          parkOder?.parkDateOut
                                      )  
                                      ) : (
                                        "รอรับรถ"
                                      )}
                                      
                                      <br />
                                      ชื่อที่จอดรถ :{" "}
                                      {parkOder?.reservs?.carpark?.carparkName}
                                      <br />
                                      สถานะ :{" "}
                                      {parkOder?.process == 0 ? (
                                        <>
                                          <Badge color="info" pill>
                                            จอง
                                          </Badge>
                                        </>
                                      ) : (
                                        ""
                                      )}
                                      {parkOder?.process == 1 ? (
                                        <>
                                          <Badge color="primary" pill>
                                            กำลังจอด
                                          </Badge>
                                        </>
                                      ) : (
                                        ""
                                      )}
                                      {parkOder?.process == 2 ? (
                                        <>
                                          <Badge color="success" pill>
                                            รับรถ
                                          </Badge>
                                        </>
                                      ) : (
                                        ""
                                      )}
                                    </Alert>
                                  </Col>
                                </Row>
                                <Row className="mb-2">
                                  <Col lg="12">
                                    <Alert variant="primary">
                                      <p>
                                        <strong>
                                          <i class="bi bi-record"></i>{" "}
                                          รายละเอียดข้อมูลผู้ฝาก
                                        </strong>
                                        <hr />
                                      </p>
                                      ชื่อผู้ฝาก :{" "}
                                      {
                                        parkOder?.reservs?.depositor
                                          ?.depositorName
                                      }
                                      <br />
                                      เบอร์โทรศัพท์ :{" "}
                                      {
                                        parkOder?.reservs?.depositor
                                          ?.depositorPhone
                                      }
                                      <br />
                                      อีเมล :{" "}
                                      {parkOder?.reservs?.depositor?.email}
                                    </Alert>
                                  </Col>
                                </Row>
                                <Row className="mb-2">
                                  <Col lg="12">
                                    <Alert variant="primary">
                                      <p>
                                        <strong>
                                          <i class="bi bi-record"></i>{" "}
                                          รายละเอียดข้อมูลรถ
                                        </strong>
                                        <hr />
                                      </p>
                                      ยีห้อรถ :{" "}
                                      {parkOder?.reservs?.car?.carName}
                                      <br />
                                      ป้ายทะเบียนรถ : {parkOder?.carNum}
                                      <br />
                                      สีรถ : {parkOder?.reservs?.car?.carColor}
                                      <br />
                                      ประเภทรถ :{" "}
                                      {parkOder?.reservs?.car?.carType}
                                    </Alert>
                                  </Col>
                                </Row>
                                <Row className="mb-2">
                                  <Col lg="12">
                                    <Alert variant="primary">
                                      <p>
                                        <strong>
                                          <i class="bi bi-record"></i>{" "}
                                          รายละเอียดข้อมูลสถานที่จอดรถ
                                        </strong>
                                        <hr />
                                      </p>
                                      ชื่อที่จอดรถ :{" "}
                                      {parkOder?.reservs?.carpark?.carparkName}
                                    </Alert>
                                  </Col>
                                </Row>
                              </Accordion.Body>
                            </Accordion.Item>
                          ))}
                        </Accordion>
                      </Row>
                    </Tab.Pane>
                  </Tab.Content>
                </Col>
              </Row>
            </Tab.Container>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleBookingClose}>
            ปิดหน้างต่าง
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={loginShow} onHide={handleLoginClose}>
        <Modal.Header closeButton>
          <Modal.Title>Login/เข้าสู่ระบบ</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleLoginSubmit} role="form">
          <Modal.Body>
            <Row className="mb-3 justify-content-center">
              <Form.Group md="4" className="mb-3">
                <Form.Label>ชื่อบัญชีผู้ใช้งาน</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="ระบุชื่อบัญชีผู้ใช้งาน"
                  onChange={(e) => handleLoginUserName(e.target.value)}
                />
                {isLoginUserName && (
                  <small style={{ color: "red" }}>ระบุชื่อบัญชีผู้ใช้งาน</small>
                )}
              </Form.Group>
              <Form.Group md="4" className="mb-3">
                <Form.Label>รหัสผ่าน</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="ระบุรหัสผ่าน"
                  onChange={(e) => handleLoginPassword(e.target.value)}
                />
                {isLoginPassword && (
                  <small style={{ color: "red" }}>ระบุรหัสผ่าน</small>
                )}
              </Form.Group>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleLoginClose}>
              ปิดหน้างต่าง
            </Button>
            <Button type="submit" variant="primary">
              เข้าสู่ระบบ
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
}

export default Header;
