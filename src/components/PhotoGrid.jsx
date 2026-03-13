import PhotoCard from "./PhotoCard";

export default function PhotoGrid({ photos, favorites, toggleFavorite }) {

  return (

    <div className="grid gap-4
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4">

      {photos.map((photo) => (

        <PhotoCard
          key={photo.id}
          photo={photo}
          toggleFavorite={toggleFavorite}
          isFavorite={favorites.includes(photo.id)}
        />

      ))}

    </div>

  );
}