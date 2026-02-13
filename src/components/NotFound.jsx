import { Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { EmojiFrown, HouseFill } from "react-bootstrap-icons";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Container
      fluid
      className="d-flex align-items-center justify-content-center"
      style={{
        minHeight: "100vh",
        backgroundColor: "blue",
        color: "white",
      }}
    >
      <div
        className="text-center p-5 rounded-4 border border-4 border-warning shadow-lg"
        style={{ backgroundColor: "rgba(0,0,0,0.2)", maxWidth: "500px" }}
      >
        <EmojiFrown size={100} className="text-warning mb-4" />

        <h1 className="display-1 fw-bold mb-2">404</h1>
        <h2 className="mb-4 text-uppercase" style={{ letterSpacing: "2px" }}>
          Pagina Smarrita
        </h2>

        <p className="lead mb-5">
          Sembra che il vento abbia soffiato questa pagina lontano. Torniamo al riparo dove il meteo
          è sotto controllo!
        </p>

        <Button
          variant="warning"
          size="lg"
          className="fw-bold px-5 py-3 rounded-pill shadow border border-2 border-dark"
          onClick={() => navigate("/")}
        >
          <HouseFill className="me-2" /> TORNA ALLA HOME
        </Button>
      </div>
    </Container>
  );
};

export default NotFound;
