const Poster = ({ src, alt }) => {
  const imgSrc =
    src && src !== "N/A"
      ? src
      : "https://placehold.co/300x450/1f1f1f/ffffff?text=No+Poster";

  return (
    <img src={imgSrc} alt={alt} className="img-fluid w-100 netflix-poster" />
  );
};

export default Poster;
