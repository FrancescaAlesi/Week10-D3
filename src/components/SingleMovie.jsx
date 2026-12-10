import { Col } from "react-bootstrap";
import { Link } from "react-router";
import Poster from "./Poster";

const SingleMovie = ({ movie }) => {
  return (
    <Col>
      <Link to={`/detail/${movie.imdbID}`} className="text-decoration-none">
        <Poster src={movie.Poster} alt={movie.Title} />
      </Link>
    </Col>
  );
};

export default SingleMovie;