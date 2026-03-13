export default function PhotoCard({ photo, toggleFavorite, isFavorite }) {

  return (

    <div className="bg-white shadow rounded p-2">

      <img
        src={photo.download_url}
        alt={photo.author}
        className="w-full h-48 object-cover rounded"
      />

      <div className="flex justify-between items-center mt-2">

        <p className="text-sm">{photo.author}</p>

        <button
          onClick={() => toggleFavorite(photo.id)}
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>

      </div>

    </div>

  );
}