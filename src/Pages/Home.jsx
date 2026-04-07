// pages/Home.jsx
import React, { useEffect, useState } from "react";
import Header from "../Components/Headers";

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("technology"); // default Currents API category
  const [language, setLanguage] = useState("en");
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_API_KEY;

  useEffect(() => {
    if (!API_KEY) {
      console.error(
        "VITE_API_KEY is missing! Check your .env or deployment settings."
      );
      return;
    }

    const fetchNews = async () => {
      try {
        // Construct URL dynamically based on category & language
        const url = `https://api.currentsapi.services/v1/latest-news?apiKey=${API_KEY}&language=${language}${
          category ? `&category=${category}` : ""
        }&limit=10`;

        const res = await fetch(url);
        const data = await res.json();

        // Currents API returns `news` array
        if (data.news && data.news.length > 0) {
          setArticles(data.news);
          setError("");
        } else {
          setArticles([]);
          setError("No articles found for this category/language.");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setArticles([]);
        setError("Failed to fetch news. Try again later.");
      }
    };

    fetchNews();
  }, [category, language, API_KEY]);

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header with category & language selectors */}
      <Header
        category={category}
        setCategory={setCategory}
        language={language}
        setLanguage={setLanguage}
      />

      <h1 className="text-2xl font-bold mb-4">Top News</h1>

      {/* Error message */}
      {error && <p className="text-red-500 mb-4">{error}</p>}

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((news, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg overflow-hidden"
          >
            {/* Image */}
            {news.image ? (
              <img
                src={news.image}
                alt="news"
                className="w-full h-48 object-cover"
              />
            ) : (
              <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
                No Image
              </div>
            )}

            {/* Content */}
            <div className="p-4">
              <h2 className="font-semibold text-lg mb-2">{news.title}</h2>

              <p className="text-sm text-gray-600 mb-2 line-clamp-3">
                {news.description || "No description available"}
              </p>

              <a
                href={news.url}
                target="_blank"
                rel="noreferrer"
                className="text-blue-500 font-medium"
              >
                Read more →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;