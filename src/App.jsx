import { useState } from 'react';
import './App.css';
import CatFetcher from './components/api';

export default function App() {
  const [cat, setCat] = useState(null);
  const [loading, setLoading] = useState(false);

  const api = {
    key: "live_pdXpwo9IZFjhbH2x6ztkRwIa2v13FWb5tqZIFp30rsdTPmuKsKS9jaWRnsdWyeXk",
    base: "https://api.thecatapi.com/v1/images/search?has_breeds=1"
  };

  const fetchCat = async () => {
    setLoading(true);
    try {
      const response = await fetch(api.base, {
        headers: { "x-api-key": api.key }
      });
      const data = await response.json();
      setCat(data[0]);
    } catch (error) {
      console.error("Error fetching cat:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-window">
      <h1>Discover Thy Cats</h1>
      <br></br>
      <br></br>

      <button onClick={fetchCat} disabled={loading}>
        {loading ? "Fetching..." : "Show Me a Cat"}
      </button>

      <CatFetcher cat={cat} />
    </div>
  );
}
