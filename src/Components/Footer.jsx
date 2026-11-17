const Footer = () => {
    return (
        <footer className="bg-black text-gray-300">

            <div className="max-w-7xl mx-auto px-8 py-16">

              
                <div className="mb-14">
                
                 <span className="text-3xl sm:text-4xl transition-transform duration-300 group-hover:-rotate-12">
                    🏏
                 </span>
                 <div className="flex items-center">
                <span className="text-3xl sm:text-4xl font-black tracking-[-0.06em] bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-400
                bg-clip-text text-transparent">
                Cricket
                </span>

                <span className="text-3xl sm:text-4xl font-black tracking-[-0.06em]  text-slate-800 dark:text-white">
                  buzz
                </span>
                </div>


                    <p className="mt-6 max-w-2xl leading-8">
                        Cricketbuzz brings cricket fans closer to the game with live scores, match updates, 
                        breaking news, player stats, and the latest action from the world of cricket — anytime, anywhere.
                    </p>

                    <div className="mt-8 space-y-3">
                        <p>📍 Chattogram, Bangladesh</p>
                        <p>📧 support@cricketbuzz.com</p>
                        <p>📞 +880 1234-567890</p>
                    </div>

                </div>

                
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">

                    
                    <div>
                        <h3 className="text-yellow-400 uppercase font-bold mb-5">
                            Quick Links
                        </h3>

                        <ul className="space-y-3">
                            <li><a href="/home" className="hover:text-white transition">Home</a></li>
                            <li><a href="/matches" className="hover:text-white transition">Matches</a></li>
                            <li><a href="/news" className="hover:text-white transition">News</a></li>
                            <li><a href="/teams" className="hover:text-white transition">Teams</a></li>
                            <li><a href="/players" className="hover:text-white transition">Players</a></li>
                            <li><a href="/tickets" className="hover:text-white transition">Tickets</a></li>
                        </ul>
                    </div>

                    
                    <div>
                        <h3 className="text-yellow-400 uppercase font-bold mb-5">
                            Categories
                        </h3>

                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-white transition">Cricket News</a></li>
                            <li><a href="#" className="hover:text-white transition">Live Matches</a></li>
                            <li><a href="#" className="hover:text-white transition">Match Results</a></li>
                            <li><a href="#" className="hover:text-white transition">Highlights</a></li>
                            <li><a href="#" className="hover:text-white transition">ICC Rankings</a></li>
                            <li><a href="#" className="hover:text-white transition">Player Status</a></li>
                        </ul>
                    </div>

                    
                    <div>
                        <h3 className="text-yellow-400 uppercase font-bold mb-5">
                            Support
                        </h3>

                        <ul className="space-y-3">
                            <li><a href="/login" className="hover:text-white transition">Login</a></li>
                            <li><a href="/register" className="hover:text-white transition">Registration</a></li>
                            <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                            <li><a href="#" className="hover:text-white transition">FAQs</a></li>
                            <li><a href="#" className="hover:text-white transition">Feedback</a></li>
                        </ul>
                    </div>

                    
                    <div>
                        <h3 className="text-yellow-400 uppercase font-bold mb-5">
                            Legal
                        </h3>

                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
                            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white transition">Cookie Policy</a></li>
                            <li><a href="#" className="hover:text-white transition">Refund Policy</a></li>
                            <li><a href="#" className="hover:text-white transition">Disclaimer</a></li>
                        </ul>
                    </div>

                    
                    <div>
                        <h3 className="text-yellow-400 uppercase font-bold mb-5">
                            Follow Us
                        </h3>

                        <ul className="space-y-3">
                            <li><a href="https://www.facebook.com/icc" target="_blank" className="hover:text-white transition">Facebook</a></li>
                            <li><a href="https://www.instagram.com/icc" target="_blank" className="hover:text-white transition">Instagram</a></li>
                            <li><a href="https://www.threads.com/@icc" target="_blank" className="hover:text-white transition">Threats</a></li>
                            <li><a href="https://www.youtube.com/@icc" target="_blank" className="hover:text-white transition">YouTube</a></li>
                            <li><a href="https://www.tiktok.com/@icc" target="_blank" className="hover:text-white transition">Tiktok</a></li>
                        </ul>
                    </div>

                </div>

                
                <div className="border-t border-gray-700 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center">

                    <p className="text-gray-400 text-sm">
                        © 2026 Cricket Base System. All Rights Reserved.
                    </p>

                    <div className="flex gap-6 mt-4 md:mt-0 text-sm">
                        <a href="#" className="hover:text-white transition">Privacy</a>
                        <a href="#" className="hover:text-white transition">Terms</a>
                        <a href="#" className="hover:text-white transition">Support</a>
                    </div>

                </div>

            </div>

        </footer>
    );
};

export default Footer;