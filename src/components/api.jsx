import '../App.css';

export default function CatFetcher({ cat }) {
  if (!cat) {
    return <p style={{ marginTop: "1rem" }}>Click the button to discover a cat!</p>;
  }

  return (
    <div className="cat-display">
      <img src={cat.url} alt="A random cat" width="350" />

      {cat.breeds && cat.breeds.length > 0 && (
        <div className="cat-info">
          <h2>{cat.breeds[0].name}</h2>
          <p><strong>Origin:</strong> {cat.breeds[0].origin}</p>
          <p><strong>Temperament:</strong> {cat.breeds[0].temperament}</p>
          <p><strong>Description:</strong> {cat.breeds[0].description}</p>
        </div>
      )}
    </div>
  );
}
