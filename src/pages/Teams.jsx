import { useState } from "react";

const Teams = () => {
  const [activeCategory, setActiveCategory] = useState("ODI");

  // =====================================================
  // TEAM DATA
  // =====================================================

  const teams = {
    // =====================================================
    // ODI - 20 TEAMS
    // Based on ICC Men's ODI rankings - 2026
    // =====================================================

    ODI: [
      {
        id: 1,
        name: "India",
        shortName: "IND",
        img: "https://flagcdn.com/w320/in.png",
      },
      {
        id: 2,
        name: "New Zealand",
        shortName: "NZ",
        img: "https://flagcdn.com/w320/nz.png",
      },
      {
        id: 3,
        name: "Australia",
        shortName: "AUS",
        img: "https://flagcdn.com/w320/au.png",
      },
      {
        id: 4,
        name: "South Africa",
        shortName: "SA",
        img: "https://flagcdn.com/w320/za.png",
      },
      {
        id: 5,
        name: "Pakistan",
        shortName: "PAK",
        img: "https://flagcdn.com/w320/pk.png",
      },
      {
        id: 6,
        name: "Sri Lanka",
        shortName: "SL",
        img: "https://flagcdn.com/w320/lk.png",
      },
      {
        id: 7,
        name: "Afghanistan",
        shortName: "AFG",
        img: "https://flagcdn.com/w320/af.png",
      },
      {
        id: 8,
        name: "England",
        shortName: "ENG",
        img: "https://flagcdn.com/w320/gb.png",
      },
      {
        id: 9,
        name: "Bangladesh",
        shortName: "BAN",
        img: "https://flagcdn.com/w320/bd.png",
      },
      {
        id: 10,
        name: "West Indies",
        shortName: "WI",
        img: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Cricket_West_Indies_Logo_2017.svg",
      },
      {
        id: 11,
        name: "Ireland",
        shortName: "IRE",
        img: "https://flagcdn.com/w320/ie.png",
      },
      {
        id: 12,
        name: "Zimbabwe",
        shortName: "ZIM",
        img: "https://flagcdn.com/w320/zw.png",
      },
      {
        id: 13,
        name: "USA",
        shortName: "USA",
        img: "https://flagcdn.com/w320/us.png",
      },
      {
        id: 14,
        name: "Scotland",
        shortName: "SCO",
        img: "https://flagcdn.com/w320/gb-sct.png",
      },
      {
        id: 15,
        name: "Netherlands",
        shortName: "NED",
        img: "https://flagcdn.com/w320/nl.png",
      },
      {
        id: 16,
        name: "Oman",
        shortName: "OMA",
        img: "https://flagcdn.com/w320/om.png",
      },
      {
        id: 17,
        name: "Nepal",
        shortName: "NEP",
        img: "https://flagcdn.com/w320/np.png",
      },
      {
        id: 18,
        name: "Namibia",
        shortName: "NAM",
        img: "https://flagcdn.com/w320/na.png",
      },
      {
        id: 19,
        name: "UAE",
        shortName: "UAE",
        img: "https://flagcdn.com/w320/ae.png",
      },
      {
        id: 20,
        name: "Canada",
        shortName: "CAN",
        img: "https://flagcdn.com/w320/ca.png",
      },
    ],

    // =====================================================
    // TEST - 12 TEAMS
    // ICC Men's Full Members
    // =====================================================

    Test: [
      {
        id: 1,
        name: "India",
        shortName: "IND",
        img: "https://flagcdn.com/w320/in.png",
      },
      {
        id: 2,
        name: "Australia",
        shortName: "AUS",
        img: "https://flagcdn.com/w320/au.png",
      },
      {
        id: 3,
        name: "England",
        shortName: "ENG",
        img: "https://flagcdn.com/w320/gb.png",
      },
      {
        id: 4,
        name: "South Africa",
        shortName: "SA",
        img: "https://flagcdn.com/w320/za.png",
      },
      {
        id: 5,
        name: "New Zealand",
        shortName: "NZ",
        img: "https://flagcdn.com/w320/nz.png",
      },
      {
        id: 6,
        name: "Pakistan",
        shortName: "PAK",
        img: "https://flagcdn.com/w320/pk.png",
      },
      {
        id: 7,
        name: "Sri Lanka",
        shortName: "SL",
        img: "https://flagcdn.com/w320/lk.png",
      },
      {
        id: 8,
        name: "West Indies",
        shortName: "WI",
        img: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Cricket_West_Indies_Logo_2017.svg",
      },
      {
        id: 9,
        name: "Bangladesh",
        shortName: "BAN",
        img: "https://flagcdn.com/w320/bd.png",
      },
      {
        id: 10,
        name: "Zimbabwe",
        shortName: "ZIM",
        img: "https://flagcdn.com/w320/zw.png",
      },
      {
        id: 11,
        name: "Afghanistan",
        shortName: "AFG",
        img: "https://flagcdn.com/w320/af.png",
      },
      {
        id: 12,
        name: "Ireland",
        shortName: "IRE",
        img: "https://flagcdn.com/w320/ie.png",
      },
    ],

    // =====================================================
    // T20 - 20 TEAMS
    // ICC Men's T20 World Cup 2026
    // =====================================================

    T20: [
      {
        id: 1,
        name: "India",
        shortName: "IND",
        img: "https://flagcdn.com/w320/in.png",
      },
      {
        id: 2,
        name: "Sri Lanka",
        shortName: "SL",
        img: "https://flagcdn.com/w320/lk.png",
      },
      {
        id: 3,
        name: "Afghanistan",
        shortName: "AFG",
        img: "https://flagcdn.com/w320/af.png",
      },
      {
        id: 4,
        name: "Australia",
        shortName: "AUS",
        img: "https://flagcdn.com/w320/au.png",
      },
      {
        id: 5,
        name: "Bangladesh",
        shortName: "BAN",
        img: "https://flagcdn.com/w320/bd.png",
      },
      {
        id: 6,
        name: "England",
        shortName: "ENG",
        img: "https://flagcdn.com/w320/gb.png",
      },
      {
        id: 7,
        name: "South Africa",
        shortName: "SA",
        img: "https://flagcdn.com/w320/za.png",
      },
      {
        id: 8,
        name: "USA",
        shortName: "USA",
        img: "https://flagcdn.com/w320/us.png",
      },
      {
        id: 9,
        name: "West Indies",
        shortName: "WI",
        img: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Cricket_West_Indies_Logo_2017.svg",
      },
      {
        id: 10,
        name: "Ireland",
        shortName: "IRE",
        img: "https://flagcdn.com/w320/ie.png",
      },
      {
        id: 11,
        name: "New Zealand",
        shortName: "NZ",
        img: "https://flagcdn.com/w320/nz.png",
      },
      {
        id: 12,
        name: "Pakistan",
        shortName: "PAK",
        img: "https://flagcdn.com/w320/pk.png",
      },
      {
        id: 13,
        name: "Canada",
        shortName: "CAN",
        img: "https://flagcdn.com/w320/ca.png",
      },
      {
        id: 14,
        name: "Italy",
        shortName: "ITA",
        img: "https://flagcdn.com/w320/it.png",
      },
      {
        id: 15,
        name: "Netherlands",
        shortName: "NED",
        img: "https://flagcdn.com/w320/nl.png",
      },
      {
        id: 16,
        name: "Namibia",
        shortName: "NAM",
        img: "https://flagcdn.com/w320/na.png",
      },
      {
        id: 17,
        name: "Zimbabwe",
        shortName: "ZIM",
        img: "https://flagcdn.com/w320/zw.png",
      },
      {
        id: 18,
        name: "Nepal",
        shortName: "NEP",
        img: "https://flagcdn.com/w320/np.png",
      },
      {
        id: 19,
        name: "Oman",
        shortName: "OMA",
        img: "https://flagcdn.com/w320/om.png",
      },
      {
        id: 20,
        name: "UAE",
        shortName: "UAE",
        img: "https://flagcdn.com/w320/ae.png",
      },
    ],
  };

  const currentTeams = teams[activeCategory];

  return (
    <div className="min-h-screen bg-slate-50">

      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <section className="bg-gradient-to-br from-emerald-50 via-white to-orange-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-16">

          <div className="max-w-3xl">

            <span className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold mb-5">
              CRICKETBUZZ
            </span>

            <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
              Cricket{" "}
              <span className="text-emerald-600">
                Teams
              </span>
            </h1>

            <p className="mt-5 text-lg text-slate-600 leading-relaxed">
              Explore international cricket teams across ODI, Test and
              T20 formats. Discover teams, countries and their cricket
              profiles in one place.
            </p>

          </div>

        </div>
      </section>


      {/* =====================================================
          CATEGORY TABS
      ===================================================== */}

      <section className="max-w-7xl mx-auto px-6 pt-10">

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2 inline-flex gap-2">

          {/* ODI */}

          <button
            onClick={() => setActiveCategory("ODI")}
            className={`px-7 py-3 rounded-xl font-bold transition ${
              activeCategory === "ODI"
                ? "bg-emerald-600 text-white shadow-md"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            🏏 ODI
          </button>


          {/* TEST */}

          <button
            onClick={() => setActiveCategory("Test")}
            className={`px-7 py-3 rounded-xl font-bold transition ${
              activeCategory === "Test"
                ? "bg-orange-500 text-white shadow-md"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            🏏 Test
          </button>


          {/* T20 */}

          <button
            onClick={() => setActiveCategory("T20")}
            className={`px-7 py-3 rounded-xl font-bold transition ${
              activeCategory === "T20"
                ? "bg-cyan-600 text-white shadow-md"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            ⚡ T20
          </button>

        </div>

      </section>


      {/* =====================================================
          TEAM SECTION
      ===================================================== */}

      <section className="max-w-7xl mx-auto px-6 py-10">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">

          <div>

            <p className="text-sm font-bold text-emerald-600 uppercase tracking-wider">
              {activeCategory} Cricket
            </p>

            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-2">
              {activeCategory} Teams
            </h2>

          </div>


          {/* Team Count */}

          <div className="bg-white border border-slate-200 rounded-xl px-4 py-2">

            <span className="text-sm text-slate-500">
              Total Teams
            </span>

            <span className="ml-2 font-black text-slate-900">
              {currentTeams.length}
            </span>

          </div>

        </div>


        {/* =====================================================
            TEAM CARDS
        ===================================================== */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {currentTeams.map((team) => (

            <div
              key={team.id}
              className="group bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >

              {/* Card Top */}

              <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6">

                <div className="flex items-center justify-between">

                  <span className="text-xs font-bold text-white/70 uppercase tracking-wider">
                    {activeCategory}
                  </span>

                  <span className="bg-white/10 text-white px-3 py-1 rounded-full text-xs font-bold">
                    {team.shortName}
                  </span>

                </div>


                {/* Team Image */}

                <div className="flex justify-center py-8">

                  <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center shadow-lg overflow-hidden p-3">

                    <img
                      src={team.img}
                      alt={`${team.name} cricket team`}
                      className="w-full h-full object-contain"
                      loading="lazy"
                    />

                  </div>

                </div>

              </div>


              {/* Card Bottom */}

              <div className="p-6">

                <h3 className="text-xl font-black text-slate-900">
                  {team.name}
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  {activeCategory} International
                </p>


                {/* View Team Button */}

                <a
                  href={`/teams/${team.shortName.toLowerCase()}`}
                  className="block w-full mt-5 bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-700 py-3 rounded-xl font-bold transition text-center"
                >
                  View Team →
                </a>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* =====================================================
          FORMAT INFORMATION
      ===================================================== */}

      <section className="max-w-7xl mx-auto px-6 pb-16">

        <div className="bg-slate-900 rounded-3xl p-8 md:p-10 text-white">

          <div className="max-w-3xl">

            <span className="text-emerald-400 text-sm font-bold uppercase tracking-wider">
              Cricket Formats
            </span>

            <h2 className="text-3xl font-black mt-2">
              Follow Your Favorite Teams
            </h2>

            <p className="text-slate-300 mt-4 leading-relaxed">
              Cricketbuzz brings together international teams from
              different formats so you can easily explore teams
              competing in ODI, Test and T20 cricket.
            </p>

          </div>


          {/* Format Cards */}

          <div className="grid md:grid-cols-3 gap-5 mt-8">

            {/* ODI */}

            <div className="bg-white/10 rounded-2xl p-5">

              <div className="text-3xl mb-3">
                🏏
              </div>

              <h3 className="font-black text-xl">
                ODI
              </h3>

              <p className="text-slate-300 text-sm mt-2">
                One Day International cricket featuring
                50-over matches.
              </p>

            </div>


            {/* TEST */}

            <div className="bg-white/10 rounded-2xl p-5">

              <div className="text-3xl mb-3">
                🏏
              </div>

              <h3 className="font-black text-xl">
                Test
              </h3>

              <p className="text-slate-300 text-sm mt-2">
                The traditional multi-day format of
                international cricket.
              </p>

            </div>


            {/* T20 */}

            <div className="bg-white/10 rounded-2xl p-5">

              <div className="text-3xl mb-3">
                ⚡
              </div>

              <h3 className="font-black text-xl">
                T20
              </h3>

              <p className="text-slate-300 text-sm mt-2">
                Fast-paced Twenty20 international cricket
                played over 20 overs per side.
              </p>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Teams;