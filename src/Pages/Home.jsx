// pages/Home.jsx
import React, { useEffect, useState } from "react";
import Header from "../Components/Headers";

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("general");
  const [language, setLanguage] = useState("en");
  
   

  const API_KEY = import.meta.env.VITE_API_KEY;
useEffect(() => {
    // 1. Prevent the fetch if the API_KEY is missing
    if (!API_KEY) {
      console.error("VITE_API_KEY is missing! Check your .env or Vercel settings.");
      return;
    }

    fetch(
      `https://gnews.io/api/v4/top-headlines?token=${API_KEY}&lang=${language}&country=in&category=${category}&max=10`
    )
      .then((res) => res.json())
      .then((data) => {
        // 2. Safety Check: Only set articles if they actually exist in the response
        if (data.articles) {
          setArticles(data.articles);
        } else {
          console.error("API Error:", data.errors || "No articles found");
          setArticles([]); // Keep it as an empty array to prevent .map() crashes
        }
      })
      .catch((err) => {
        console.log("Fetch error:", err);
        setArticles([]); // Reset to empty array on network failure
      });
  }, [category, language, API_KEY]);;

  return (
  
  
  <div className="container mx-auto px-4 py-6">
    <Header category={category} setCategory={setCategory} language={language} setLanguage={setLanguage}  />

      <h1 className="text-2xl font-bold mb-4">Top News</h1>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((news, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg overflow-hidden"
          >
            {/* Image */}
            <img
              src={news.image}
              alt="news"
              className="w-full h-48 object-cover"
            />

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
