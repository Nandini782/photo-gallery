import { useState, useReducer, useMemo, useCallback, useEffect } from "react";
import useFetchPhotos from "./hooks/useFetchPhotos";
import { favoritesReducer } from "./reducer/favoritesReducer";
import PhotoGrid from "./components/PhotoGrid";
import SearchBar from "./components/SearchBar";

function App() {

  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  const initialFav =
    JSON.parse(localStorage.getItem("favorites")) || [];

  const [favorites, dispatch] =
    useReducer(favoritesReducer, initialFav);

  const toggleFavorite = useCallback((id) => {

    dispatch({
      type: "TOGGLE_FAVORITE",
      payload: id
    });

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );

  }, [favorites]);

  const filteredPhotos = useMemo(() => {

    return photos.filter((photo) =>
      photo.author
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  }, [photos, search]);

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-center">{error}</p>;

  return (

    <div className="max-w-6xl mx-auto p-4">

      <h1 className="text-3xl font-bold mb-4">
        Photo Gallery
      </h1>

      <SearchBar search={search} setSearch={setSearch} />

      <PhotoGrid
        photos={filteredPhotos}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
      />

    </div>
  );
}

export default App;