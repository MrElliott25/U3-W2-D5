import { Container, Row, Col } from "react-bootstrap";

const MeteoFooter = () => {
  return (
    <footer className="py-3 fixed-bottom">
      <Container>
        <Row>
          <Col className="text-center">
            <p className="text-white mb-0 sm-small">
              <strong className="pe-3">Epi-Weather</strong> &copy; {new Date().getFullYear()}
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default MeteoFooter;
