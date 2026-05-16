import { useEffect, useState } from "react";

export default function App() {

  const backend = 'http://192.168.1.165:8080';

  const [songs, setSongs] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const loadSongs = async () => {

    try {

      const response = await fetch(`${backend}/songs`);

      const data = await response.json();

      setSongs(data);

    } catch (e) {

      alert("Error loading songs");

    }
  };

  useEffect(() => {

    loadSongs();

  }, []);

  const playSong = (index) => {

    if (!songs[index]) return;

    setCurrentIndex(index);

    const player = document.getElementById("player");

    player.src =
      `${backend}/play?fileName=` +
      encodeURIComponent(songs[index]);

    player.play();
  };

  const nextSong = () => {

    if (songs.length === 0) return;

    const next = (currentIndex + 1) % songs.length;

    playSong(next);
  };

  const previousSong = () => {

    if (songs.length === 0) return;

    const prev =
      (currentIndex - 1 + songs.length) % songs.length;

    playSong(prev);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 pb-40">

      <div className="max-w-md mx-auto">

        <h1 className="text-3xl font-bold mb-2 text-center">
          My Music Stream
        </h1>

        <p className="text-zinc-400 text-center mb-6">
          Personal Ad-Free Music Player
        </p>

        {/* Download Section */}
        <div className="bg-zinc-900 rounded-2xl p-4 shadow-xl mb-6">

          <h2 className="text-xl font-semibold mb-4">
            Download Song
          </h2>

          <input
            id="songInput"
            type="text"
            placeholder="Enter song name"
            className="w-full p-3 rounded-xl bg-zinc-800 border border-zinc-700 outline-none mb-4"
          />

          <button
            onClick={async () => {

              const song =
                document.getElementById("songInput").value;

              if (!song) {
                alert("Enter song name");
                return;
              }

              try {

                await fetch(
                  `${backend}/search-download?song=${encodeURIComponent(song)}`
                );

                alert("Download Started");

                loadSongs();

              } catch (e) {

                alert("Error downloading song");

              }
            }}
            className="w-full bg-green-500 hover:bg-green-600 transition-all p-3 rounded-xl font-semibold"
          >
            Download
          </button>

        </div>

        {/* Songs */}
        <div className="bg-zinc-900 rounded-2xl p-4 shadow-xl">

          <div className="flex items-center justify-between mb-4">

            <h2 className="text-xl font-semibold">
              Songs
            </h2>

            <button
              onClick={loadSongs}
              className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-xl"
            >
              Refresh
            </button>

          </div>

          <div>

            {
              songs.map((song, index) => (

                <div
                  key={index}
                  className="bg-zinc-800 rounded-xl p-3 mb-3 flex items-center justify-between"
                >

                  <span className="max-w-[220px] overflow-hidden text-ellipsis whitespace-nowrap">
                    {song}
                  </span>

                  <button
                    onClick={() => playSong(index)}
                    className="bg-green-500 px-4 py-2 rounded-xl"
                  >
                    Play
                  </button>

                </div>
              ))
            }

          </div>

        </div>

        {/* Player */}
        <div className="fixed bottom-0 left-0 right-0 bg-zinc-950 p-4 border-t border-zinc-800">

          <div className="flex gap-3 mb-3">

            <button
              onClick={previousSong}
              className="bg-zinc-800 px-4 py-2 rounded-xl"
            >
              ⏮ Prev
            </button>

            <button
              onClick={nextSong}
              className="bg-zinc-800 px-4 py-2 rounded-xl"
            >
              Next ⏭
            </button>

          </div>

          <audio
            id="player"
            controls
            autoPlay
            onEnded={nextSong}
            className="w-full"
          />

        </div>

      </div>

    </div>
  );
}
