import { useState } from "react";

const Tickets = () => {
  const tickets = [
    {
      id: 1,
      team1: "India",
      team2: "Bangladesh",
      shortTeam1: "IND",
      shortTeam2: "BAN",
      flag1: "https://flagcdn.com/w320/in.png",
      flag2: "https://flagcdn.com/w320/bd.png",
      format: "ODI",
      date: "October 10, 2026",
      time: "2:30 PM",
      venue: "Sher-e-Bangla National Cricket Stadium",
      city: "Dhaka, Bangladesh",
      price: 800,
      available: 120,
    },

    {
      id: 2,
      team1: "Australia",
      team2: "England",
      shortTeam1: "AUS",
      shortTeam2: "ENG",
      flag1: "https://flagcdn.com/w320/au.png",
      flag2: "https://flagcdn.com/w320/gb.png",
      format: "T20",
      date: "October 15, 2026",
      time: "7:30 PM",
      venue: "Melbourne Cricket Ground",
      city: "Melbourne, Australia",
      price: 1200,
      available: 85,
    },

    {
      id: 3,
      team1: "Pakistan",
      team2: "Sri Lanka",
      shortTeam1: "PAK",
      shortTeam2: "SL",
      flag1: "https://flagcdn.com/w320/pk.png",
      flag2: "https://flagcdn.com/w320/lk.png",
      format: "T20",
      date: "October 18, 2026",
      time: "7:00 PM",
      venue: "Gaddafi Stadium",
      city: "Lahore, Pakistan",
      price: 700,
      available: 210,
    },

    {
      id: 4,
      team1: "South Africa",
      team2: "New Zealand",
      shortTeam1: "SA",
      shortTeam2: "NZ",
      flag1: "https://flagcdn.com/w320/za.png",
      flag2: "https://flagcdn.com/w320/nz.png",
      format: "Test",
      date: "October 22, 2026",
      time: "10:00 AM",
      venue: "Newlands Cricket Ground",
      city: "Cape Town, South Africa",
      price: 1000,
      available: 65,
    },

    {
      id: 5,
      team1: "Bangladesh",
      team2: "Pakistan",
      shortTeam1: "BAN",
      shortTeam2: "PAK",
      flag1: "https://flagcdn.com/w320/bd.png",
      flag2: "https://flagcdn.com/w320/pk.png",
      format: "T20",
      date: "October 25, 2026",
      time: "6:30 PM",
      venue: "Sher-e-Bangla National Cricket Stadium",
      city: "Dhaka, Bangladesh",
      price: 600,
      available: 180,
    },

    {
      id: 6,
      team1: "India",
      team2: "Australia",
      shortTeam1: "IND",
      shortTeam2: "AUS",
      flag1: "https://flagcdn.com/w320/in.png",
      flag2: "https://flagcdn.com/w320/au.png",
      format: "Test",
      date: "November 2, 2026",
      time: "9:30 AM",
      venue: "Narendra Modi Stadium",
      city: "Ahmedabad, India",
      price: 1500,
      available: 95,
    },
  ];

  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // =====================================================
  // FILTER TICKETS
  // =====================================================

  const filteredTickets = tickets.filter((ticket) => {
    const matchesCategory =
      activeCategory === "All" ||
      ticket.format === activeCategory;

    const matchesSearch =
      ticket.team1.toLowerCase().includes(search.toLowerCase()) ||
      ticket.team2.toLowerCase().includes(search.toLowerCase()) ||
      ticket.venue.toLowerCase().includes(search.toLowerCase()) ||
      ticket.city.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // =====================================================
  // OPEN BOOKING
  // =====================================================

  const openBooking = (ticket) => {
    setSelectedMatch(ticket);
    setQuantity(1);
  };

  // =====================================================
  // CLOSE BOOKING
  // =====================================================

  const closeBooking = () => {
    setSelectedMatch(null);
    setQuantity(1);
  };

  // =====================================================
  // TOTAL PRICE
  // =====================================================

  const totalPrice = selectedMatch
    ? selectedMatch.price * quantity
    : 0;

  // =====================================================
  // SUBMIT BOOKING
  // =====================================================

  const submitBooking = () => {
    setSelectedMatch(null);
    setQuantity(1);

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-orange-50 px-6 py-20">

        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-emerald-200/30 blur-3xl"></div>

        <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-orange-200/30 blur-3xl"></div>

        <div className="relative mx-auto max-w-7xl text-center">

          <span className="inline-flex items-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-emerald-600 shadow-sm">
            🎟️ Cricket Tickets
          </span>

          <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Don't Miss the

            <span className="block bg-gradient-to-r from-emerald-500 to-orange-500 bg-clip-text text-transparent">
              Cricket Action
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Book your tickets and experience the excitement of live cricket
            matches from the stadium.
          </p>

        </div>

      </section>


      {/* =====================================================
          SEARCH + FILTER
      ===================================================== */}

      <section className="px-6 py-10">

        <div className="mx-auto max-w-7xl">

          <div className="rounded-3xl bg-white p-6 shadow-sm">

            {/* Search */}

            <div className="relative">

              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">
                🔍
              </span>

              <input
                type="text"
                placeholder="Search by team, venue or city..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-slate-800 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
              />

            </div>


            {/* Categories */}

            <div className="mt-6 flex flex-wrap gap-3">

              {["All", "ODI", "Test", "T20"].map((category) => (

                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-6 py-2.5 text-sm font-bold transition ${
                    activeCategory === category
                      ? "bg-emerald-500 text-white shadow-md"
                      : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-600"
                  }`}
                >
                  {category}
                </button>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          TICKET CARDS
      ===================================================== */}

      <section className="px-6 pb-20">

        <div className="mx-auto max-w-7xl">

          {filteredTickets.length === 0 ? (

            <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">

              <div className="text-5xl">
                🎟️
              </div>

              <h3 className="mt-4 text-2xl font-bold text-slate-800">
                No tickets found
              </h3>

              <p className="mt-2 text-slate-500">
                Try searching for another team, venue or match format.
              </p>

            </div>

          ) : (

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

              {filteredTickets.map((ticket) => (

                <div
                  key={ticket.id}
                  className="group overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >

                  {/* Top */}

                  <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 p-5 text-white">

                    <div className="flex items-center justify-between">

                      <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
                        {ticket.format}
                      </span>

                      <span className="text-sm font-medium">
                        🎟️ {ticket.available} left
                      </span>

                    </div>

                  </div>


                  {/* Match */}

                  <div className="p-6">

                    <div className="flex items-center justify-between">

                      {/* Team 1 */}

                      <div className="w-[40%] text-center">

                        <div className="mx-auto flex h-16 items-center justify-center">
                          <img
                            src={ticket.flag1}
                            alt={`${ticket.team1} flag`}
                            className="max-h-14 w-20 object-contain"
                          />
                        </div>

                        <h3 className="mt-2 font-bold text-slate-800">
                          {ticket.team1}
                        </h3>

                        <p className="text-sm text-slate-400">
                          {ticket.shortTeam1}
                        </p>

                      </div>


                      {/* VS */}

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-black text-slate-500">
                        VS
                      </div>


                      {/* Team 2 */}

                      <div className="w-[40%] text-center">

                        <div className="mx-auto flex h-16 items-center justify-center">
                          <img
                            src={ticket.flag2}
                            alt={`${ticket.team2} flag`}
                            className="max-h-14 w-20 object-contain"
                          />
                        </div>

                        <h3 className="mt-2 font-bold text-slate-800">
                          {ticket.team2}
                        </h3>

                        <p className="text-sm text-slate-400">
                          {ticket.shortTeam2}
                        </p>

                      </div>

                    </div>


                    {/* Match information */}

                    <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">

                      <div className="flex items-start gap-3">

                        <span className="text-lg">
                          📅
                        </span>

                        <div>

                          <p className="text-xs font-semibold text-slate-400">
                            DATE & TIME
                          </p>

                          <p className="text-sm font-semibold text-slate-700">
                            {ticket.date}
                          </p>

                          <p className="text-sm text-slate-500">
                            {ticket.time}
                          </p>

                        </div>

                      </div>


                      <div className="flex items-start gap-3">

                        <span className="text-lg">
                          📍
                        </span>

                        <div>

                          <p className="text-xs font-semibold text-slate-400">
                            VENUE
                          </p>

                          <p className="text-sm font-semibold text-slate-700">
                            {ticket.venue}
                          </p>

                          <p className="text-sm text-slate-500">
                            {ticket.city}
                          </p>

                        </div>

                      </div>

                    </div>


                    {/* Price + Button */}

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">

                      <div>

                        <p className="text-xs font-semibold text-slate-400">
                          TICKET PRICE
                        </p>

                        <p className="text-2xl font-black text-emerald-600">
                          Tk {ticket.price}
                        </p>

                        <p className="text-xs text-slate-400">
                          per ticket
                        </p>

                      </div>


                      <button
                        onClick={() => openBooking(ticket)}
                        className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-500"
                      >
                        Book Now →
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </section>


      {/* =====================================================
          BOOKING MODAL
      ===================================================== */}

      {selectedMatch && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 backdrop-blur-sm">

          <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">

            {/* Modal Header */}

            <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-5 text-white">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm font-medium text-emerald-100">
                    BOOK YOUR TICKET
                  </p>

                  <h2 className="mt-1 text-2xl font-black">
                    {selectedMatch.team1} vs {selectedMatch.team2}
                  </h2>

                </div>

                <button
                  onClick={closeBooking}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-xl transition hover:bg-white/30"
                >
                  ×
                </button>

              </div>

            </div>


            {/* Modal Body */}

            <div className="p-6">

              {/* Match details */}

              <div className="rounded-2xl bg-slate-50 p-4">

                <div className="flex items-center justify-between">

                  {/* Team 1 */}

                  <div className="text-center">

                    <div className="flex h-12 w-16 items-center justify-center">
                      <img
                        src={selectedMatch.flag1}
                        alt={`${selectedMatch.team1} flag`}
                        className="max-h-10 w-full object-contain"
                      />
                    </div>

                    <p className="mt-1 text-sm font-bold text-slate-700">
                      {selectedMatch.shortTeam1}
                    </p>

                  </div>


                  {/* VS */}

                  <div className="text-center">

                    <p className="text-xs font-bold text-slate-400">
                      {selectedMatch.format}
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-600">
                      VS
                    </p>

                  </div>


                  {/* Team 2 */}

                  <div className="text-center">

                    <div className="flex h-12 w-16 items-center justify-center">
                      <img
                        src={selectedMatch.flag2}
                        alt={`${selectedMatch.team2} flag`}
                        className="max-h-10 w-full object-contain"
                      />
                    </div>

                    <p className="mt-1 text-sm font-bold text-slate-700">
                      {selectedMatch.shortTeam2}
                    </p>

                  </div>

                </div>


                <div className="mt-4 border-t border-slate-200 pt-4 text-center">

                  <p className="text-sm font-semibold text-slate-700">
                    📅 {selectedMatch.date}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    📍 {selectedMatch.venue}
                  </p>

                </div>

              </div>


              {/* Quantity */}

              <div className="mt-6">

                <label className="text-sm font-bold text-slate-700">
                  Number of Tickets
                </label>

                <div className="mt-3 flex items-center justify-between rounded-2xl border border-slate-200 p-3">

                  <button
                    onClick={() =>
                      setQuantity((prev) => Math.max(1, prev - 1))
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-xl font-bold text-slate-700 transition hover:bg-slate-200"
                  >
                    −
                  </button>

                  <span className="text-xl font-black text-slate-800">
                    {quantity}
                  </span>

                  <button
                    onClick={() =>
                      setQuantity((prev) =>
                        Math.min(
                          selectedMatch.available,
                          prev + 1
                        )
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-xl font-bold text-slate-700 transition hover:bg-slate-200"
                  >
                    +
                  </button>

                </div>

              </div>


              {/* Price */}

              <div className="mt-6 rounded-2xl bg-emerald-50 p-5">

                <div className="flex items-center justify-between">

                  <span className="text-sm font-semibold text-slate-600">
                    Price per ticket
                  </span>

                  <span className="font-bold text-slate-800">
                    Tk {selectedMatch.price}
                  </span>

                </div>


                <div className="mt-3 flex items-center justify-between border-t border-emerald-100 pt-3">

                  <span className="font-bold text-slate-700">
                    Total
                  </span>

                  <span className="text-2xl font-black text-emerald-600">
                    Tk {totalPrice}
                  </span>

                </div>

              </div>


              {/* Submit */}

              <button
                onClick={submitBooking}
                className="mt-6 w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 py-4 font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:from-emerald-600 hover:to-emerald-700"
              >
                Confirm Booking
              </button>

              <p className="mt-3 text-center text-xs text-slate-400">
                Your ticket booking request will be submitted.
              </p>

            </div>

          </div>

        </div>

      )}


      {/* =====================================================
          SUCCESS MESSAGE
      ===================================================== */}

      {submitted && (

        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 px-4 backdrop-blur-sm">

          <div className="w-full max-w-md animate-[bounce_0.5s_ease-out] rounded-3xl bg-white p-8 text-center shadow-2xl">

            {/* Animated Check */}

            <div className="mx-auto flex h-20 w-20 animate-pulse items-center justify-center rounded-full bg-emerald-100">

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-3xl font-black text-white shadow-lg shadow-emerald-500/30">
                ✓
              </div>

            </div>


            {/* Success text */}

            <h2 className="mt-6 text-2xl font-black text-slate-900">
              Ticket Submitted!
            </h2>

            <p className="mt-3 text-slate-500">
              Your ticket booking request has been submitted successfully.
            </p>


            <div className="mt-6 rounded-2xl bg-emerald-50 px-4 py-3">

              <p className="text-sm font-semibold text-emerald-700">
                🎟️ Booking request received
              </p>

            </div>


            <button
              onClick={() => setSubmitted(false)}
              className="mt-6 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-500"
            >
              Done
            </button>

          </div>

        </div>

      )}

    </div>
  );
};

export default Tickets;