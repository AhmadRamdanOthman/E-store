import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/free-mode";
// import required modules
import { Autoplay, Pagination, Navigation, FreeMode } from "swiper/modules";

import FinalProductLoading from "../components/products/FinalProductLoading";
import PageTransition from "../PageTransition";
import CardProduct from "../components/products/CardProduct";


function SearchResults() {
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const query = new URLSearchParams(useLocation().search).get("query");

  //console.log(searchResults);
  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${query}`,
        );
        const data = await res.json();
        setSearchResults(data.products || []);
      } catch (error) {
        console.log("search results error" + error);
      } finally {
        setLoading(false);
      }
    };
    if (query) fetchResults();
  }, [query]);

  return (
    <PageTransition>
      <div className="category-products">
        {loading ? (
          <FinalProductLoading key={query} />
        ) :searchResults.length > 0 ? (
          <div className="container">
            <div className="top_slide">
              <h2>{query}</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Molestias, voluptates?
              </p>
            </div>
            <div className="products">
              <Swiper
                freeMode={true}
                breakpoints={{
                  640: {
                    slidesPerView: 2,
                    spaceBetween: 0,
                  },
                  768: {
                    slidesPerView: 3,
                    spaceBetween: 40,
                  },
                  1024: {
                    slidesPerView: 4,
                    spaceBetween: 10,
                  },
                  1280: {
                    slidesPerView: 5,
                    spaceBetween: 10,
                  },
                }}
                loop={true}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                navigation={true}
                modules={[Autoplay, Navigation]}
                className="mySwiper"
              >
                {searchResults.map((item, index) => {
                  return (
                    <SwiperSlide key={index}>
                      <CardProduct data={item} />
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          </div>
        ): <div className="container"><p>No Results Found.</p></div>} 
      </div>
    </PageTransition>
  );
}

export default SearchResults;
