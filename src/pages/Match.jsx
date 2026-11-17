import { useEffect, useState } from "react";

const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("live");

  // =====================================================
  // MANUALLY ADD YOUTUBE HIGHLIGHTS HERE
  // =====================================================

  const highlights = [
    {
      title: "England vs Sri Lanka Highlights",
      videoId: "IKrPMBpIvGQ?si=2YPJ1qXjPggYdwv3",
    },
    {
      title: "India vs Afganistan Highlights",
      videoId: "TapC28fhANQ",
    },
    {
      title: "India vs New zealand Highlights",
      videoId: "Htb__om6Gvs?si=u3G9fhjL_QqiNd8j",
    },
    {
      title: "Guyana vs Jamaica Highlights",
      videoId: "ffiAe7wOINE",
    },
    {
      title: "Pakistan vs England Highlights",
      videoId: "gbeoMLB4Fic?si=9IAiwrEeq4-e-NH3",
    },
    {
      title: "Pakistan vs Sri Lanka Highlights",
      videoId: "gmqzsUUdwhM?si=qedslaSne0PhyT8i",
    },
  ];

  // =====================================================
  // FETCH CURRENT MATCHES FROM CRICAPI
  // =====================================================

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const API_KEY = import.meta.env.VITE_CRICKET_API_KEY;

        const response = await fetch(
          `https://api.cricapi.com/v1/currentMatches?apikey=${API_KEY}&offset=0`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch matches");
        }

        const data = await response.json();

        console.log("CricAPI Response:", data);

        setMatches(data.data || []);
      } catch (error) {
        console.log("Error fetching matches:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  // =====================================================
  // ONLY LIVE MATCHES
  // =====================================================

  const liveMatches = matches.filter(
    (match) =>
      match.matchStarted === true &&
      match.matchEnded === false
  );

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="min-h-screen bg-slate-50">

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <section className="bg-gradient-to-br from-emerald-50 via-white to-orange-50 border-b border-slate-200">

        <div className="max-w-7xl mx-auto px-6 py-14">

          <div className="max-w-3xl">

            <span className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold mb-5">
              CRICKETBUZZ
            </span>

            <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
              Matches &

              <span className="text-emerald-600">
                {" "}Highlights
              </span>
            </h1>

            <p className="mt-5 text-lg text-slate-600 leading-relaxed">
              Follow live cricket matches, scores, match updates and
              watch the latest cricket highlights.
            </p>

          </div>

        </div>

      </section>

      {/* =================================================
          TABS
      ================================================= */}

      <section className="max-w-7xl mx-auto px-6 pt-8">

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2 inline-flex gap-2">

          {/* LIVE MATCHES TAB */}

          <button
            onClick={() => setActiveTab("live")}
            className={`px-6 py-3 rounded-xl font-bold transition ${
              activeTab === "live"
                ? "bg-emerald-600 text-white shadow-md"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            🏏 Live Matches
          </button>

          {/* HIGHLIGHTS TAB */}

          <button
            onClick={() => setActiveTab("highlights")}
            className={`px-6 py-3 rounded-xl font-bold transition ${
              activeTab === "highlights"
                ? "bg-orange-500 text-white shadow-md"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            🎬 Highlights
          </button>

        </div>

      </section>

      {/* =================================================
          LIVE MATCHES
      ================================================= */}

      {activeTab === "live" && (

        <section className="max-w-7xl mx-auto px-6 py-10">

          {/* =================================================
              LOADING
          ================================================= */}

          {loading ? (

            <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-slate-200">

              <div className="text-5xl mb-4">
                🏏
              </div>

              <h2 className="text-2xl font-bold text-slate-800">
                Loading Matches...
              </h2>

              <p className="text-slate-500 mt-2">
                Getting the latest cricket match information.
              </p>

            </div>

          ) : liveMatches.length === 0 ? (

            /* =================================================
                NO LIVE MATCHES
            ================================================= */

            <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-slate-200">

              <div className="text-5xl mb-4">
                🏏
              </div>

              <h2 className="text-2xl font-bold text-slate-800">
                No Live Matches
              </h2>

              <p className="text-slate-500 mt-2">
                There are currently no live matches available.
              </p>

            </div>

          ) : (

            /* =================================================
                LIVE MATCH CARDS
            ================================================= */

            <div className="grid lg:grid-cols-2 gap-8">

              {liveMatches.map((match) => (

                <div
                  key={match.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-200"
                >

                  {/* =================================================
                      LIVE VIDEO PLACEHOLDER
                  ================================================= */}

                  <div className="bg-slate-950 h-56 flex items-center justify-center">

                    <div className="text-center">

                      <div className="text-5xl mb-3">
                        📺
                      </div>

                      <p className="text-white font-bold text-lg">
                        Live Match
                      </p>

                      <p className="text-slate-400 text-sm mt-1">
                        Live video source not available
                      </p>

                    </div>

                  </div>

                  {/* =================================================
                      MATCH INFORMATION
                  ================================================= */}

                  <div className="p-6">

                    {/* MATCH TYPE + LIVE STATUS */}

                    <div className="flex items-center justify-between mb-4">

                      <span className="text-xs font-bold bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full">
                        {match.matchType?.toUpperCase() || "MATCH"}
                      </span>

                      <span className="text-xs font-bold bg-red-100 text-red-600 px-3 py-1.5 rounded-full">
                        ● LIVE
                      </span>

                    </div>

                    {/* MATCH NAME */}

                    <h2 className="text-2xl font-extrabold text-slate-900">
                      {match.name || "Match"}
                    </h2>

                    {/* =================================================
                        SCORE
                    ================================================= */}

                    {match.score && match.score.length > 0 ? (

                      <div className="mt-6 space-y-3">

                        {match.score.map((score, index) => (

                          <div
                            key={index}
                            className="bg-slate-50 rounded-2xl p-4 border border-slate-200"
                          >

                            <div className="flex items-center justify-between">

                              <div>

                                <p className="font-bold text-slate-800">
                                  {score.inning || "Team"}
                                </p>

                                <p className="text-sm text-slate-500 mt-1">
                                  Overs:{" "}
                                  {score.overs ??
                                    score.o ??
                                    "-"}
                                </p>

                              </div>

                              <div className="text-right">

                                <p className="text-2xl font-black text-emerald-600">

                                  {score.runs ??
                                    score.r ??
                                    0}

                                  /

                                  {score.wickets ??
                                    score.w ??
                                    0}

                                </p>

                              </div>

                            </div>

                          </div>

                        ))}

                      </div>

                    ) : (

                      <div className="mt-6 bg-slate-50 rounded-2xl p-4 text-center">

                        <p className="text-slate-500">
                          Score not available
                        </p>

                      </div>

                    )}

                    {/* =================================================
                        MATCH STATUS
                    ================================================= */}

                    <div className="mt-5 bg-emerald-50 rounded-2xl p-4">

                      <p className="text-sm font-semibold text-emerald-700">
                        {match.status || "Live match in progress"}
                      </p>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      )}

      {/* =================================================
          HIGHLIGHTS
      ================================================= */}

      {activeTab === "highlights" && (

        <section className="max-w-7xl mx-auto px-6 py-10">

          {highlights.length === 0 ? (

            /* =================================================
                NO HIGHLIGHTS
            ================================================= */

            <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-slate-200">

              <div className="text-5xl mb-4">
                🎬
              </div>

              <h2 className="text-2xl font-bold text-slate-800">
                No Highlights Available
              </h2>

              <p className="text-slate-500 mt-2">
                Highlights will be added soon.
              </p>

            </div>

          ) : (

            /* =================================================
                HIGHLIGHT CARDS
            ================================================= */

            <div className="grid md:grid-cols-2 gap-8">

              {highlights.map((highlight, index) => (

                <div
                  key={index}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-200"
                >

                  {/* =================================================
                      YOUTUBE VIDEO
                  ================================================= */}

                  <div className="w-full bg-black">

                    {highlight.videoId !== "YOUR_VIDEO_ID" ? (

                      <iframe
                        className="w-full aspect-video"
                        src={`https://www.youtube.com/embed/${highlight.videoId}`}
                        title={highlight.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      ></iframe>

                    ) : (

                      <div className="aspect-video flex items-center justify-center">

                        <p className="text-white">
                          YouTube video not added yet.
                        </p>

                      </div>

                    )}

                  </div>

                  {/* =================================================
                      HIGHLIGHT INFORMATION
                  ================================================= */}

                  <div className="p-6">

                    <div className="flex items-center justify-between mb-4">

                      <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full">
                        HIGHLIGHTS
                      </span>

                      <span className="text-sm font-bold text-slate-500">
                        🎬 VIDEO
                      </span>

                    </div>

                    <h2 className="text-xl font-extrabold text-slate-900">
                      {highlight.title}
                    </h2>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      )}

    </div>
  );
};

export default Matches;