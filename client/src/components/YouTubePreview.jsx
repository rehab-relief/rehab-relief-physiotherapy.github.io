import { useState } from "react";

const YouTubePreview = ({ videoId }) => {
  const [play, setPlay] = useState(false);

  return (
    <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg">
      {!play ? (
        <button
          onClick={() => setPlay(true)}
          className="relative w-full h-full group"
          aria-label="Play video"
        >
          {/* Thumbnail */}
          <img
            src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
            alt="Physiotherapy Camp Media Coverage"
            className="w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="w-16 h-16 bg-red-600 rounded-full
                         flex items-center justify-center
                         text-white text-2xl
                         group-hover:scale-110 transition"
            >
              ▶
            </div>
          </div>
        </button>
      ) : (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title="Physiotherapy Camp Coverage"
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}
    </div>
  );
};

export default YouTubePreview;
