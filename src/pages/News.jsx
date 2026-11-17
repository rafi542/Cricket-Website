import { useEffect, useState } from "react";

const News = () => {
    const [news, setNews] = useState([]);
    useEffect(() => {
    const fetchNews = async () => {
    try {

        const NEWS_API_KEY = import.meta.env.VITE_GNEWS_API_KEY;

        const response = await fetch(
            `https://gnews.io/api/v4/search?q=cricket&lang=en&max=10&sortby=publishedAt&apikey=${NEWS_API_KEY}`
        );

        const data = await response.json();

        console.log("News API response:", data);
        console.log("Status:", response.status);

        if (!response.ok) {
            throw new Error(
                `GNews API Error: ${response.status} - ${data.errors?.join(", ") || data.message || "Unknown error"}`
            );
        }

        setNews(data.articles || []);

    } catch (error) {

        console.log("Error fetching news:", error);

    }
};
    
    fetchNews();
}, []);
  return (
    <>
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
                            className="hidden sm:block text-emerald-600
                                       font-semibold hover:text-orange-500 transition"
                        >
                            All News →
                        </a>

                    </div>


                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

    {news.map((article, index) => (

        <article
            key={index}
            className="bg-white rounded-2xl overflow-hidden
                       shadow-sm hover:shadow-xl
                       transition duration-300"
        >

            <img
                src={article.image}
                alt={article.title}
                className="w-full h-52 object-cover"
            />

            <div className="p-6">

                <span className="text-orange-500 text-sm font-bold">
                    CRICKET NEWS
                </span>

                <h3 className="text-xl font-bold mt-3
                               hover:text-emerald-500 transition">
                    {article.title}
                </h3>

                <p className="text-slate-500 text-sm mt-3 leading-relaxed">
                    {article.description}
                </p>

                <p className="text-xs text-slate-400 mt-4">
                    {new Date(article.publishedAt).toLocaleDateString()}
                </p>

                <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-5 font-semibold
                               text-emerald-600"
                >
                    Read More →
                </a>

            </div>

        </article>

    ))}

</div>

                </div>

            </section>
    </>
  )
}

export default News