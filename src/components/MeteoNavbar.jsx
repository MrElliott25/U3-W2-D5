import { Navbar, Form, FormControl, Button, Container, Row, Col } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { Search } from "react-bootstrap-icons";
import { useState } from "react";

const MeteoNavbar = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/details/${query}`);
    }
  };

  return (
    <Navbar className="py-2 border-0 sticky-top">
      <Container fluid className="px-3">
        <Row className="w-100 align-items-center m-0">
          <Col xs={3} sm={4} className="p-0">
            <Navbar.Brand as={Link} to="/" className="d-flex align-items-center px-3">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/1/1e/Weather_%28iOS%29.png?20221005111336"
                alt="Logo"
                height="35"
              />
            </Navbar.Brand>
          </Col>

          <Col xs={6} sm={4} className="p-0">
            <Form className="d-flex" onSubmit={handleSearch}>
              <div className="input-group searchbar">
                <FormControl
                  type="search"
                  placeholder="Cerca una città..."
                  className="rounded-start-pill border-end-0"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <Button
                  type="submit"
                  variant="outline-primary"
                  className="rounded-end-pill border-start-0 bg-white text-muted"
                >
                  <Search size={18} />
                </Button>
              </div>
            </Form>
          </Col>

          <Col xs={3} sm={4} className="p-0 d-none d-sm-block"></Col>
        </Row>
      </Container>
    </Navbar>
  );
};

export default MeteoNavbar;
