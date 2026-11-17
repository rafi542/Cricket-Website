
import { useEffect, useState } from "react";

const Home = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [news, setNews] = useState([]);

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
        console.error("Error fetching matches:", error);
      } finally {
        setLoading(false);
      }
    };

    const fetchNews = async () => {
      try {
        const NEWS_API_KEY = import.meta.env.VITE_GNEWS_API_KEY;

        const response = await fetch(
          `https://gnews.io/api/v4/search?q=cricket&lang=en&max=10&sortby=publishedAt&apikey=${NEWS_API_KEY}`
        );

        const data = await response.json();

        console.log("GNews Response:", data);

        if (!response.ok) {
          throw new Error(
            data.errors?.join(", ") ||
              data.message ||
              "Failed to fetch cricket news"
          );
        }

        setNews(data.articles || []);
      } catch (error) {
        console.error("Error fetching news:", error);
      }
    };

    fetchMatches();
    fetchNews();
  }, []);

  // Previous completed match
  const previousMatch = matches.find(
    (match) =>
      match.matchStarted === true && match.matchEnded === true
  );

  // Currently live matches
  const liveMatches = matches.filter(
    (match) =>
      match.matchStarted === true && match.matchEnded === false
  );

  return (
    <div className="bg-slate-50 text-slate-800">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-orange-50" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[600px] py-16">
            {/* Hero Content */}
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-600 font-semibold text-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                The World of Cricket
              </span>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight">
                <span className="text-slate-900">
                  Every Match.
                </span>

                <br />

                <span className="bg-gradient-to-r from-emerald-500 via-green-500 to-cyan-500 bg-clip-text text-transparent">
                  Every Moment.
                </span>
              </h1>

              <p className="mt-6 text-lg text-slate-600 max-w-xl leading-relaxed">
                Cricketbuzz brings cricket fans closer to the game
                with live scores, match updates, breaking news,
                player statistics and the latest action from
                the world of cricket.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                {/* UPDATED EXPLORE MATCHES LINK */}
                <a
                  href="/match"
                  className="px-7 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 text-white font-bold shadow-lg shadow-orange-500/30 hover:-translate-y-1 transition duration-300"
                >
                  Explore Matches →
                </a>

                <a
                  href="/news"
                  className="px-7 py-3.5 rounded-full border-2 border-slate-200 text-slate-700 font-bold hover:border-emerald-500 hover:text-emerald-500 transition duration-300"
                >
                  Latest News
                </a>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-10 mt-10">
                <div>
                  <p className="text-3xl font-black text-slate-900">
                    50+
                  </p>
                  <p className="text-sm text-slate-500">Matches</p>
                </div>

                <div>
                  <p className="text-3xl font-black text-slate-900">
                    20+
                  </p>
                  <p className="text-sm text-slate-500">Teams</p>
                </div>

                <div>
                  <p className="text-3xl font-black text-slate-900">
                    500+
                  </p>
                  <p className="text-sm text-slate-500">Players</p>
                </div>
              </div>
            </div>

            {/* PREVIOUS MATCH CARD */}
            <div className="bg-slate-900 rounded-[32px] p-8 text-white shadow-xl">
              {previousMatch ? (
                <>
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg">
                      PREVIOUS MATCH SCORE
                    </h3>
                  </div>

                  <p className="text-center text-slate-400 mt-10">
                    {previousMatch.matchType?.toUpperCase()}
                  </p>

                  <h2 className="text-center text-xl font-bold mt-4">
                    {previousMatch.name}
                  </h2>

                  <div className="mt-8 text-center">
                    <p className="text-slate-400 text-sm">
                      {previousMatch.dateTimeGMT
                        ? new Date(
                            previousMatch.dateTimeGMT
                          ).toLocaleString()
                        : "Date not available"}
                    </p>

                    {previousMatch.score?.length > 0 ? (
                      <div className="space-y-2 mt-5">
                        {previousMatch.score.map((score, index) => (
                          <div
                            key={`${score.inning}-${index}`}
                            className="flex justify-between items-center bg-slate-700 rounded-lg p-3"
                          >
                            <span className="text-slate-300 font-semibold">
                              {score.inning}
                            </span>

                            <span className="text-white font-black">
                              {score.runs ?? score.r ?? 0}/
                              {score.wickets ?? score.w ?? 0}{" "}
                              ({score.overs ?? score.o ?? "-"})
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-slate-400 mt-5">
                        Score not available
                      </p>
                    )}
                  </div>

                  <div className="mt-6 bg-slate-800 rounded-xl p-4 text-center">
                    <p className="text-emerald-400 font-semibold">
                      {previousMatch.status || "Match completed"}
                    </p>
                  </div>
                </>
              ) : (
                <div className="text-center py-10">
                  <h3 className="font-bold text-lg">
                    PREVIOUS MATCH
                  </h3>

                  <p className="text-slate-400 mt-6">
                    {loading
                      ? "Loading previous match..."
                      : "No previous matches available"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* LIVE MATCHES SECTION */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="text-orange-500 font-bold uppercase text-sm">
                Stay Updated
              </span>

              <h2 className="text-3xl sm:text-4xl font-black mt-2">
                Live Matches
              </h2>
            </div>

            <a
              href="/match"
              className="hidden sm:block text-emerald-600 font-semibold hover:text-orange-500 transition"
            >
              View All →
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <p className="text-slate-500">
                Loading matches...
              </p>
            ) : liveMatches.length === 0 ? (
              <p className="text-slate-500">
                No current live matches available.
              </p>
            ) : (
              liveMatches.slice(0, 3).map((match) => (
                <div
                  key={match.id}
                  className="border border-slate-200 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-xl transition duration-300"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">
                      {match.matchType?.toUpperCase() || "MATCH"}
                    </span>

                    <span className="text-red-500 text-sm font-bold">
                      ● LIVE
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-center mt-6">
                    {match.name}
                  </h3>

                  {match.score?.length > 0 ? (
                    <div className="mt-5 space-y-2">
                      {match.score.map((score, index) => (
                        <div
                          key={`${score.inning}-${index}`}
                          className="flex justify-between items-center bg-slate-50 rounded-lg p-3"
                        >
                          <span className="font-semibold text-sm">
                            {score.inning}
                          </span>

                          <span className="font-black">
                            {score.runs ?? score.r ?? 0}/
                            {score.wickets ?? score.w ?? 0}{" "}
                            ({score.overs ?? score.o ?? "-"})
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-5 text-center text-slate-500">
                      Score not available
                    </p>
                  )}

                  <p className="text-center text-sm text-slate-500 mt-4">
                    {match.status || "Live match in progress"}
                  </p>

                  <a
                    href="/match"
                    className="block text-center mt-6 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold hover:bg-emerald-500 hover:text-white transition"
                  >
                    Match Details →
                  </a>
                </div>
              ))
            )}
          </div>

        </div>
      </section>

      {/* CRICKET NEWS */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="text-orange-500 font-bold uppercase text-sm">
                Latest Updates
              </span>

              <h2 className="text-3xl sm:text-4xl font-black mt-2">
                Cricket News
              </h2>
            </div>

            <a
              href="/news"
              className="hidden sm:block text-emerald-600 font-semibold hover:text-orange-500 transition"
            >
              All News →
            </a>
          </div>

          {news.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center">
              <p className="text-slate-500">
                Cricket news is currently unavailable.
              </p>

              <a
                href="/news"
                className="inline-block mt-4 text-emerald-600 font-semibold"
              >
                Visit News Page →
              </a>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {news.slice(0, 3).map((article, index) => (
                <article
                  key={article.url || index}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
                >
                  {article.image ? (
                    <img
                      src={article.image}
                      alt={article.title || "Cricket news"}
                      loading="lazy"
                      className="w-full h-52 object-cover"
                    />
                  ) : (
                    <div className="w-full h-52 bg-gradient-to-br from-emerald-100 to-orange-100 flex items-center justify-center">
                      <span className="text-5xl">🏏</span>
                    </div>
                  )}

                  <div className="p-6">
                    <span className="text-orange-500 text-sm font-bold">
                      CRICKET NEWS
                    </span>

                    <h3 className="text-xl font-bold mt-3 hover:text-emerald-500 transition">
                      {article.title}
                    </h3>

                    <p className="text-slate-500 text-sm mt-3 leading-relaxed">
                      {article.description || "Read the latest cricket news and updates."}
                    </p>

                    <p className="text-xs text-slate-400 mt-4">
                      {article.publishedAt
                        ? new Date(
                            article.publishedAt
                          ).toLocaleDateString()
                        : "Date unavailable"}
                    </p>

                    {article.url && (
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-5 font-semibold text-emerald-600 hover:text-orange-500 transition"
                      >
                        Read More →
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* TICKET BANNER */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-orange-500 via-orange-400 to-amber-400 p-8 sm:p-12">
            <div className="relative grid md:grid-cols-2 items-center gap-8">
              <div>
                <span className="text-white/80 uppercase font-bold text-sm">
                  Don't Miss The Action
                </span>

                <h2 className="text-3xl sm:text-4xl font-black text-white mt-3">
                  Get Your Match Tickets
                </h2>

                <p className="text-white/90 mt-4 max-w-xl">
                  Book your seats for upcoming cricket matches
                  and experience the excitement live from the stadium.
                </p>

                <a
                  href="/tickets"
                  className="inline-block mt-7 px-7 py-3.5 rounded-full bg-white text-orange-500 font-bold hover:bg-slate-900 hover:text-white transition duration-300"
                >
                  Book Tickets →
                </a>
              </div>

              <div className="hidden md:flex justify-center">
                <div className="text-9xl">🎟️</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
