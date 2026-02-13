import { Container, Card, Row, Col, Badge, Spinner, Button } from "react-bootstrap";
import {
  GeoAltFill,
  ThermometerHigh,
  Droplet,
  Wind,
  Speedometer,
  EyeFill,
  SunsetFill,
  SunriseFill,
  CloudFill,
  Compass,
} from "react-bootstrap-icons";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Details = () => {
  const [detailedCity, setDetailedCity] = useState(null);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  const navigate = useNavigate();
  const params = useParams();
  const cityAPI = `https://api.openweathermap.org/data/2.5/forecast?q=${params.cityName}&appid=4c746a244f0c7658dcf446f2a030f8ad&units=metric`;

  const formatTime = (APICode) => {
    return new Date(APICode * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const getNextFiveDays = () => {
    const days = [];
    const options = { weekday: "short", day: "numeric", month: "short" };

    for (let i = 0; i < 5; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push({
        label: i === 0 ? "Oggi" : i === 1 ? "Domani" : date.toLocaleDateString("it-IT", options),
        index: i * 8,
        //L'API va di 3h in 3h, quindi faccio *8 perchè così salto 24h e prendo il giorno dopo
      });
    }
    return days;
  };

  useEffect(() => {
    fetch(cityAPI)
      .then((res) => {
        if (res.ok) return res.json();
        else throw new Error("Errore nella pesca dei dati!");
      })
      .then((data) => {
        setDetailedCity(data);
        setSelectedDayIndex(0);
      })
      .catch((err) => {
        console.log("Errore", err);
        navigate("*");
      });
  }, [params.cityName]);

  const currentData = detailedCity ? detailedCity.list[selectedDayIndex] : null;

  return (
    <Container
      fluid
      className="py-5 d-flex flex-column justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #0000FF 0%, #3333FF 100%)",
      }}
    >
      {detailedCity && currentData ? (
        <>
          <Card
            className="shadow-lg rounded-4 overflow-hidden"
            style={{ maxWidth: "900px", width: "100%", border: "4px solid black" }}
          >
            <div
              className="p-4 text-white d-flex justify-content-between align-items-center"
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.1)",
                background: "linear-gradient(90deg, #0000FF, #5555FF)",
              }}
            >
              <div>
                <div className="d-flex align-items-center">
                  <GeoAltFill className="me-2 text-warning" size={24} />
                  <h2 className="mb-0 fw-bold text-uppercase">
                    {detailedCity.city.name}, {detailedCity.city.country}
                  </h2>
                </div>
                <small className="opacity-75">
                  Data Previsione: {new Date(currentData.dt * 1000).toLocaleDateString()}
                </small>
              </div>
              <Badge
                bg="warning"
                text="dark"
                className="px-3 py-2 fs-6 shadow-sm border border-2 border-dark"
              >
                {selectedDayIndex === 0 ? "LIVE" : "PREVISIONE"}
              </Badge>
            </div>

            <Card.Body className="p-0">
              <Row className="g-0">
                <Col
                  md={5}
                  className="d-flex flex-column justify-content-center align-items-center p-3 p-md-5 border-end bg-light bg-opacity-50"
                >
                  <img
                    src={`http://openweathermap.org/img/wn/${currentData.weather[0].icon}@4x.png`}
                    alt="weather icon"
                    style={{ width: "150px", filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.1))" }}
                  />
                  <h1 className="display-1 fw-bold text-primary mb-0">
                    {Math.round(currentData.main.temp)}°C
                  </h1>
                  <h4 className="text-muted text-uppercase fw-bold">
                    {currentData.weather[0].description}
                  </h4>
                  <div className="mt-3 text-secondary fw-semibold">
                    <ThermometerHigh /> Percepita: {currentData.main.feels_like}°C
                  </div>
                </Col>

                <Col md={7} className="p-3 p-md-5">
                  <h5
                    className="text-primary fw-bold mb-4 border-bottom pb-2 text-uppercase"
                    style={{ letterSpacing: "1px" }}
                  >
                    Parametri Atmosferici
                  </h5>

                  <Row className="g-4">
                    <Col xs={6}>
                      <div className="d-flex align-items-center">
                        <Droplet className="text-info me-3" size={22} />
                        <div>
                          <small
                            className="d-block text-muted text-uppercase fw-bold"
                            style={{ fontSize: "0.7rem" }}
                          >
                            Umidità
                          </small>
                          <span className="h5 fw-bold mb-0">{currentData.main.humidity}%</span>
                        </div>
                      </div>
                    </Col>
                    <Col xs={6}>
                      <div className="d-flex align-items-center">
                        <Wind className="text-primary me-3" size={22} />
                        <div>
                          <small
                            className="d-block text-muted text-uppercase fw-bold"
                            style={{ fontSize: "0.7rem" }}
                          >
                            Vento
                          </small>
                          <span className="h5 fw-bold mb-0">{currentData.wind.speed} km/h</span>
                        </div>
                      </div>
                    </Col>
                    <Col xs={6}>
                      <div className="d-flex align-items-center">
                        <Speedometer className="text-danger me-3" size={22} />
                        <div>
                          <small
                            className="d-block text-muted text-uppercase fw-bold"
                            style={{ fontSize: "0.7rem" }}
                          >
                            Pressione
                          </small>
                          <span className="h5 fw-bold mb-0">{currentData.main.pressure} hPa</span>
                        </div>
                      </div>
                    </Col>
                    <Col xs={6}>
                      <div className="d-flex align-items-center">
                        <EyeFill className="text-secondary me-3" size={22} />
                        <div>
                          <small
                            className="d-block text-muted text-uppercase fw-bold"
                            style={{ fontSize: "0.7rem" }}
                          >
                            Visibilità
                          </small>
                          <span className="h5 fw-bold mb-0">
                            {currentData.visibility / 1000} km
                          </span>
                        </div>
                      </div>
                    </Col>
                    <Col xs={6}>
                      <div className="d-flex align-items-center">
                        <CloudFill className="text-muted me-3" size={22} />
                        <div>
                          <small
                            className="d-block text-muted text-uppercase fw-bold"
                            style={{ fontSize: "0.7rem" }}
                          >
                            Nuvole
                          </small>
                          <span className="h5 fw-bold mb-0">{currentData.clouds.all}%</span>
                        </div>
                      </div>
                    </Col>
                    <Col xs={6}>
                      <div className="d-flex align-items-center">
                        <Compass className="text-success me-3" size={22} />
                        <div>
                          <small
                            className="d-block text-muted text-uppercase fw-bold"
                            style={{ fontSize: "0.7rem" }}
                          >
                            Direz. Vento
                          </small>
                          <span className="h5 fw-bold mb-0">{currentData.wind.deg}°</span>
                        </div>
                      </div>
                    </Col>
                  </Row>

                  <h5
                    className="text-primary fw-bold mt-5 mb-4 border-bottom pb-2 text-uppercase"
                    style={{ letterSpacing: "1px" }}
                  >
                    Astronomia
                  </h5>
                  <Row>
                    <Col xs={6} className="text-center border-end">
                      <SunriseFill className="text-warning mb-2" size={30} />
                      <div className="h6 fw-bold mb-0">{formatTime(detailedCity.city.sunrise)}</div>
                      <small className="text-muted text-uppercase" style={{ fontSize: "0.6rem" }}>
                        Alba
                      </small>
                    </Col>
                    <Col xs={6} className="text-center">
                      <SunsetFill className="text-danger mb-2" size={30} />
                      <div className="h6 fw-bold mb-0">{formatTime(detailedCity.city.sunset)}</div>
                      <small className="text-muted text-uppercase" style={{ fontSize: "0.6rem" }}>
                        Tramonto
                      </small>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </Card.Body>

            <div className="bg-light p-3 text-center border-top">
              <small className="text-muted fw-bold">
                Previsioni Meteo Accurate • Aggiornato al {new Date().toLocaleDateString()}
              </small>
            </div>
          </Card>

          {/* MALEDETTI STRACAXX DI BOTTONI MI HANNO FATTO RIFARE TUTTO IL CODICE */}
          <div
            className="mt-4 d-flex justify-content-center gap-3 flex-wrap w-100"
            style={{ maxWidth: "900px" }}
          >
            {getNextFiveDays().map((day) => (
              <Button
                key={day.index}
                variant={selectedDayIndex === day.index ? "warning" : "light"}
                className="px-4 py-3 fw-bold shadow border border-3 border-dark text-uppercase"
                style={{
                  minWidth: "130px",
                  transition: "all 0.2s ease",
                  transform: "skewX(-10deg)", //Grazie IA è proprio fico questo
                }}
                onClick={() => setSelectedDayIndex(day.index)}
              >
                <span style={{ display: "inline-block" }}>{day.label}</span>
              </Button>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center">
          <Spinner animation="border" variant="white" size="lg" className="mb-2 text-warning" />
          <p className="text-white fw-bold">Caricamento meteo...</p>
        </div>
      )}
    </Container>
  );
};

export default Details;
