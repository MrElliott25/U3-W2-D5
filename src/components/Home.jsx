import { useEffect, useState } from "react";
import { Container, Card, Row, Col, Badge, Spinner } from "react-bootstrap";
import { Droplet, Wind, GeoAltFill } from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";

const Home = function () {
  const [queryRome, setQueryRome] = useState("");
  const [queryLondon, setQueryLondon] = useState("");
  const [queryNewYork, setQueryNewYork] = useState("");
  const navigate = useNavigate();

  const weatherAPIRome = `https://api.openweathermap.org/data/2.5/forecast?q=Rome,IT&appid=4c746a244f0c7658dcf446f2a030f8ad&units=metric`;
  const weatherAPILondon = `https://api.openweathermap.org/data/2.5/forecast?q=London,GB&appid=4c746a244f0c7658dcf446f2a030f8ad&units=metric`;
  const weatherAPINewYork = `https://api.openweathermap.org/data/2.5/forecast?q=New%20York,US&appid=4c746a244f0c7658dcf446f2a030f8ad&units=metric`;

  useEffect(() => {
    //Fetch statiche per la home
    fetch(weatherAPIRome)
      .then((res) => {
        if (res.ok) return res.json();
        else throw new Error("Errore nella pesca dei dati!");
      })
      .then((data) => {
        setQueryRome(data);
        console.log(data);
      })
      .catch((err) => {
        console.log("Errore", err);
      });

    fetch(weatherAPILondon)
      .then((res) => {
        if (res.ok) return res.json();
        else throw new Error("Errore nella pesca dei dati!");
      })
      .then((data) => {
        setQueryLondon(data);
        console.log(data);
      })
      .catch((err) => {
        console.log("Errore", err);
      });

    fetch(weatherAPINewYork)
      .then((res) => {
        if (res.ok) return res.json();
        else throw new Error("Errore nella pesca dei dati!");
      })
      .then((data) => {
        setQueryNewYork(data);
        console.log(data);
      })
      .catch((err) => {
        console.log("Errore", err);
      });
  }, []);
  return (
    <Container
      fluid
      className="px-4 py-3 d-flex flex-column"
      style={{
        minHeight: "calc(100vh - 120px)",
        background: "linear-gradient(180deg, #0000FF 0%, #3333FF 100%)",
      }}
    >
      <Row className="g-4 flex-grow-1 align-items-stretch">
        <Col xs={12} lg={4} className="d-flex">
          {/* London Card */}
          {queryLondon ? (
            <Card className="shadow-sm border-0 rounded-4 w-100 d-flex flex-column h-100">
              <Card.Body className="p-4 d-flex flex-column">
                <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center text-center">
                  {/* 1. Nome Città */}
                  <div className="d-flex align-items-center justify-content-center">
                    <GeoAltFill className="text-danger me-2" size={20} />
                    <h3
                      role="button"
                      className="mb-0 fw-bold"
                      onClick={() => navigate(`/details/${queryLondon.city.name},GB`)}
                    >
                      {queryLondon.city.name}, {queryLondon.city.country}
                    </h3>
                  </div>
                  <Badge
                    bg="light"
                    text="dark"
                    className="border mb-4 mt-1"
                    style={{ fontSize: "0.8rem" }}
                  >
                    Oggi
                  </Badge>

                  <div className="mt-4">
                    <h1 className="display-1 fw-bold mb-0 text-primary" style={{ lineHeight: "1" }}>
                      {Math.round(queryLondon.list[0].main.temp)} °C
                    </h1>
                    <p
                      className="text-muted text-uppercase fw-semibold mb-0 mt-2"
                      style={{ letterSpacing: "1px" }}
                    >
                      {queryLondon.list[0].weather[0].description}
                    </p>
                  </div>
                </div>

                <Row className="bg-light rounded-4 py-3 g-0 text-center mt-2 shadow-sm border">
                  <Col
                    xs={6}
                    className="border-end d-flex flex-column align-items-center justify-content-center"
                  >
                    <div className="text-muted small">
                      <Droplet className="me-1" size={14} /> Umidità
                    </div>
                    <div className="h5 fw-bold mb-0">{queryLondon.list[0].main.humidity}%</div>
                  </Col>
                  <Col
                    xs={6}
                    className="d-flex flex-column align-items-center justify-content-center"
                  >
                    <div className="text-muted small">
                      <Wind className="me-1" size={14} /> Vento
                    </div>
                    <div className="h5 fw-bold mb-0">{queryLondon.list[0].wind.speed} km/h</div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ) : (
            <Col
              xs={12}
              lg={4}
              className="d-flex justify-content-center align-items-center"
              style={{ minHeight: "300px" }}
            >
              <div className="text-center">
                <Spinner animation="border" variant="primary" className="mb-2" />
                <p className="text-muted small">Caricamento meteo...</p>
              </div>
            </Col>
          )}
        </Col>

        <Col xs={12} lg={4} className="d-flex">
          {/* Rome Card */}
          {queryRome ? (
            <Card className="shadow-sm border-0 rounded-4 w-100 d-flex flex-column h-100">
              <Card.Body className="p-4 d-flex flex-column">
                <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center text-center">
                  <div className="d-flex align-items-center justify-content-center">
                    <GeoAltFill className="text-danger me-2" size={20} />
                    <h3
                      role="button"
                      className="mb-0 fw-bold"
                      onClick={() => navigate(`/details/${queryRome.city.name},IT`)}
                    >
                      {queryRome.city.name}, {queryRome.city.country}
                    </h3>
                  </div>
                  <Badge
                    bg="light"
                    text="dark"
                    className="border mb-4 mt-1"
                    style={{ fontSize: "0.8rem" }}
                  >
                    Oggi
                  </Badge>

                  <div className="mt-4">
                    <h1 className="display-1 fw-bold mb-0 text-primary" style={{ lineHeight: "1" }}>
                      {Math.round(queryRome.list[0].main.temp)} °C
                    </h1>
                    <p
                      className="text-muted text-uppercase fw-semibold mb-0 mt-2"
                      style={{ letterSpacing: "1px" }}
                    >
                      {queryRome.list[0].weather[0].description}
                    </p>
                  </div>
                </div>

                <Row className="bg-light rounded-4 py-3 g-0 text-center mt-2 shadow-sm border">
                  <Col
                    xs={6}
                    className="border-end d-flex flex-column align-items-center justify-content-center"
                  >
                    <div className="text-muted small">
                      <Droplet className="me-1" size={14} /> Umidità
                    </div>
                    <div className="h5 fw-bold mb-0">{queryRome.list[0].main.humidity}%</div>
                  </Col>
                  <Col
                    xs={6}
                    className="d-flex flex-column align-items-center justify-content-center"
                  >
                    <div className="text-muted small">
                      <Wind className="me-1" size={14} /> Vento
                    </div>
                    <div className="h5 fw-bold mb-0">{queryRome.list[0].wind.speed} km/h</div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ) : (
            <Col
              xs={12}
              lg={4}
              className="d-flex justify-content-center align-items-center"
              style={{ minHeight: "300px" }}
            >
              <div className="text-center">
                <Spinner animation="border" variant="primary" className="mb-2" />
                <p className="text-muted small">Caricamento meteo...</p>
              </div>
            </Col>
          )}
        </Col>

        <Col xs={12} lg={4} className="d-flex">
          {/* New York Card */}
          {queryNewYork ? (
            <Card
              className="shadow-sm rounded-4 w-100 d-flex flex-column h-100 border-2"
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)",
                borderColor: "#dee2e6",
              }}
            >
              <Card.Body className="p-4 d-flex flex-column">
                <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center text-center">
                  <div className="d-flex align-items-center justify-content-center">
                    <GeoAltFill className="text-danger me-2" size={20} />
                    <h3
                      role="button"
                      className="mb-0 fw-bold text-dark"
                      onClick={() => navigate(`/details/${queryNewYork.city.name},US`)}
                    >
                      {queryNewYork.city.name}, {queryNewYork.city.country}
                    </h3>
                  </div>
                  <Badge bg="white" text="dark" className="border mt-2 shadow-sm px-3">
                    Oggi
                  </Badge>

                  {/* Temperatura ben staccata */}
                  <div className="mt-5">
                    <h1
                      className="display-1 fw-bold mb-0 text-primary"
                      style={{ lineHeight: "0.8" }}
                    >
                      {Math.round(queryNewYork.list[0].main.temp)}°C
                    </h1>
                    <p
                      className="text-muted text-uppercase fw-bold mt-3 mb-0"
                      style={{ letterSpacing: "2px", fontSize: "0.85rem" }}
                    >
                      {queryNewYork.list[0].weather[0].description}
                    </p>
                  </div>
                </div>

                {/* Footer: Umidità e Vento ravvicinati al centro */}
                <Row className="bg-white bg-opacity-75 rounded-4 py-3 g-0 text-center mt-2 border shadow-sm">
                  <Col xs={6} className="border-end d-flex flex-column align-items-center">
                    <div className="text-muted small fw-bold mb-1">
                      <Droplet size={14} className="me-1" />
                      UMIDITÀ
                    </div>
                    <div className="h5 fw-bold mb-0">{queryNewYork.list[0].main.humidity}%</div>
                  </Col>
                  <Col xs={6} className="d-flex flex-column align-items-center">
                    <div className="text-muted small fw-bold mb-1">
                      <Wind size={14} className="me-1" />
                      VENTO
                    </div>
                    <div className="h5 fw-bold mb-0">{queryNewYork.list[0].wind.speed} km/h</div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ) : (
            <Col
              xs={12}
              lg={4}
              className="d-flex justify-content-center align-items-center"
              style={{ minHeight: "300px" }}
            >
              <div className="text-center">
                <Spinner animation="border" variant="primary" className="mb-2" />
                <p className="text-muted small">Caricamento meteo...</p>
              </div>
            </Col>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Home;
