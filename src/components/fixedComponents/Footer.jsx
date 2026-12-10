import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router";
import {
  FaFacebookSquare,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="mt-5 pt-4 pb-3 text-secondary netflix-footer">
      <Container className="netflix-footer-container">
        {/* Icone social */}
        <div className="d-flex gap-3 mb-3 fs-5">
          <FaFacebookSquare className="cursor-pointer" />
          <FaInstagram className="cursor-pointer" />
          <FaTwitter className="cursor-pointer" />
          <FaYoutube className="cursor-pointer" />
        </div>

        <Row className="row-cols-2 row-cols-md-4 g-3 small">
          {/* Prima colonna di link */}
          <Col className="d-flex flex-column gap-2">
            <Link to="/audio" className="text-secondary text-decoration-none">
              Audio and Subtitles
            </Link>
            <Link to="/media" className="text-secondary text-decoration-none">
              Media Center
            </Link>
            <Link to="/privacy" className="text-secondary text-decoration-none">
              Privacy
            </Link>
            <Link to="/contact" className="text-secondary text-decoration-none">
              Contact us
            </Link>
          </Col>

          {/* Seconda colonna di link */}
          <Col className="d-flex flex-column gap-2">
            <Link to="/description" className="text-secondary text-decoration-none">
              Audio description
            </Link>
            <Link to="/investor" className="text-secondary text-decoration-none">
              Investor Relations
            </Link>
            <Link to="/legal" className="text-secondary text-decoration-none">
              Legal Notices
            </Link>
          </Col>

          {/* Terza colonna di link */}
          <Col className="d-flex flex-column gap-2">
            <Link to="/help" className="text-secondary text-decoration-none">
              Help Center
            </Link>
            <Link to="/jobs" className="text-secondary text-decoration-none">
              Jobs
            </Link>
            <Link to="/cookie" className="text-secondary text-decoration-none">
              Cookie Preferences
            </Link>
          </Col>

          {/* Quarta colonna di link */}
          <Col className="d-flex flex-column gap-2">
            <Link to="/gift" className="text-secondary text-decoration-none">
              Gift Cards
            </Link>
            <Link to="/terms" className="text-secondary text-decoration-none">
              Terms of Use
            </Link>
            <Link to="/corporate" className="text-secondary text-decoration-none">
              Corporate Information
            </Link>
          </Col>
        </Row>

        {/* Pulsante */}
        <div className="mt-3">
          <Button variant="outline-secondary" size="sm" className="rounded-0">
            Service Code
          </Button>
        </div>

        {/* Nota di copyright */}
        <p className="mt-3 small mb-0">© 1997-2026 Netflix, Inc.</p>
      </Container>
    </footer>
  );
};

export default Footer;
