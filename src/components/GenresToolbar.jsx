import { Dropdown } from "react-bootstrap";
import { BsGridFill, BsGrid3X3GapFill } from "react-icons/bs";

const GenresToolbar = ({ titolo, selectedGenre, onSelectGenre }) => {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      <div className="d-flex align-items-center gap-4">
        <h2 className="mb-0 fw-bold">{titolo}</h2>

        {/* Selezione del genere */}
        <Dropdown>
          <Dropdown.Toggle
            variant="dark"
            size="sm"
            className="border border-secondary rounded-0 px-3"
          >
            {selectedGenre
              ? selectedGenre.charAt(0).toUpperCase() + selectedGenre.slice(1)
              : "Genres"}
          </Dropdown.Toggle>

          <Dropdown.Menu variant="dark">
            <Dropdown.Item
              active={selectedGenre === ""}
              onClick={() => onSelectGenre("")}
            >
              Tutti
            </Dropdown.Item>
            <Dropdown.Item
              active={selectedGenre === "comedy"}
              onClick={() => onSelectGenre("comedy")}
            >
              Comedy
            </Dropdown.Item>
            <Dropdown.Item
              active={selectedGenre === "drama"}
              onClick={() => onSelectGenre("drama")}
            >
              Drama
            </Dropdown.Item>
            <Dropdown.Item
              active={selectedGenre === "thriller"}
              onClick={() => onSelectGenre("thriller")}
            >
              Thriller
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>

      {/* Icone */}
      <div className="d-flex align-items-center gap-3 text-secondary fs-5">
        <BsGridFill className="cursor-pointer" />
        <BsGrid3X3GapFill className="cursor-pointer" />
      </div>
    </div>
  );
};

export default GenresToolbar;
