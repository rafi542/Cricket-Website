import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

const Navbar = () => {

    const navigate = useNavigate();

    const [currentUser, setCurrentUser] = useState(null);
    const [logoutError, setLogoutError] = useState("");

    // Check whether user is logged in
    const isLoggedIn =
        localStorage.getItem("cricketbuzzLoggedIn") === "true";


    useEffect(() => {
        const savedUser = localStorage.getItem("cricketbuzzCurrentUser");

        if (savedUser) {
            try {
                setCurrentUser(JSON.parse(savedUser));
            } catch {
                setCurrentUser(null);
            }
        }
    }, [isLoggedIn]);


    const firstName = currentUser?.name?.trim().split(" ")[0] || "User";


    // Logout function
    const handleLogout = async () => {

        try {
            if (auth) {
                await signOut(auth);
            }

            localStorage.removeItem("cricketbuzzLoggedIn");
            localStorage.removeItem("cricketbuzzCurrentUser");
            navigate("/login");
        } catch {
            setLogoutError("Unable to log out. Please try again.");
        }

    };


    return (

        <nav className="bg-black shadow-sm border-b sticky top-0 z-50">

            <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-8">


                {/* Cricketbuzz Logo */}

                <h1 className="group flex items-center gap-1.5 cursor-pointer select-none">

                    <span className="text-3xl sm:text-4xl transition-transform duration-300 group-hover:-rotate-12">
                        🏏
                    </span>

                    <span className="text-3xl sm:text-4xl font-black tracking-tighter bg-gradient-to-r from-emerald-500 via-green-500 to-cyan-500 bg-clip-text text-transparent">
                        Cricket
                    </span>

                    <span className="text-3xl sm:text-4xl font-black tracking-tighter bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent drop-shadow-sm">
                        buzz
                    </span>

                </h1>


                {/* Navigation */}

                <ul className="flex items-center gap-10 text-[17px] font-medium text-gray-700">


                    {/* Home */}

                    <li>

                        <a
                            href="/home"
                            className="relative px-1 py-2 text-sm sm:text-base font-semibold text-orange-500 transition-colors duration-300 hover:text-emerald-500 after:absolute after:left-1/2 after:-bottom-1 after:h-[3px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-gradient-to-r after:from-emerald-500 after:to-cyan-500 after:transition-all after:duration-300 hover:after:w-full"
                        >
                            Home
                        </a>

                    </li>


                    {/* Matches */}

                    <li>

                        <a
                            href="/match"
                            className="relative px-1 py-2 text-sm sm:text-base font-semibold text-orange-500 transition-colors duration-300 hover:text-emerald-500 after:absolute after:left-1/2 after:-bottom-1 after:h-[3px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-gradient-to-r after:from-emerald-500 after:to-cyan-500 after:transition-all after:duration-300 hover:after:w-full"
                        >
                            Matches
                        </a>

                    </li>


                    {/* News */}

                    <li>

                        <a
                            href="/news"
                            className="relative px-1 py-2 text-sm sm:text-base font-semibold text-orange-500 transition-colors duration-300 hover:text-emerald-500 after:absolute after:left-1/2 after:-bottom-1 after:h-[3px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-gradient-to-r after:from-emerald-500 after:to-cyan-500 after:transition-all after:duration-300 hover:after:w-full"
                        >
                            News
                        </a>

                    </li>


                    {/* Teams */}

                    <li>

                        <a
                            href="/teams"
                            className="relative px-1 py-2 text-sm sm:text-base font-semibold text-orange-500 transition-colors duration-300 hover:text-emerald-500 after:absolute after:left-1/2 after:-bottom-1 after:h-[3px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-gradient-to-r after:from-emerald-500 after:to-cyan-500 after:transition-all after:duration-300 hover:after:w-full"
                        >
                            Teams
                        </a>

                    </li>




                    {/* Tickets */}

                    <li>

                        <a
                            href="/tickets"
                            className="relative px-1 py-2 text-sm sm:text-base font-semibold text-orange-500 transition-colors duration-300 hover:text-emerald-500 after:absolute after:left-1/2 after:-bottom-1 after:h-[3px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-gradient-to-r after:from-emerald-500 after:to-cyan-500 after:transition-all after:duration-300 hover:after:w-full"
                        >
                            Tickets
                        </a>

                    </li>

                </ul>


                {/* Login / Register OR Logout */}

                <div className="flex items-center gap-4">


                    {isLoggedIn ? (

                        /* User Menu */

                        <div className="relative group">

                            {/* User button */}
                            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800 text-white font-semibold transition-all duration-300 hover:bg-gray-700">
                                <span>{firstName}</span>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 10l5 5 5-5H7z" />
                                </svg>
                            </button>

                            {/* Dropdown menu */}
                            <div className="absolute right-0 z-10 hidden w-48 mt-2 bg-white rounded-md shadow-lg group-hover:block">
                                <a
                                    href="/dashboard"
                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                >
                                    Dashboard
                                </a>

                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                                >
                                    Logout
                                </button>
                            </div>
                            {logoutError && (
                                <p role="alert" className="absolute right-0 mt-2 w-56 rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
                                    {logoutError}
                                </p>
                            )}
                        </div>

                    ) : (

                        /* Login + Register */

                        <>

                            <a
                                href="/login"
                                className="px-6 py-2.5 rounded-full border-2 border-orange-500 text-orange-500 font-semibold hover:bg-orange-500 hover:text-white transition-all duration-300"
                            >
                                Login
                            </a>

                            <a
                                href="/registration"
                                className="px-6 py-2.5 rounded-full border-2 border-orange-500 text-orange-500 font-semibold hover:bg-orange-500 hover:text-white transition-all duration-300"
                            >
                                Register
                            </a>

                        </>

                    )}

                </div>

            </div>

        </nav>

    );
};

export default Navbar;

