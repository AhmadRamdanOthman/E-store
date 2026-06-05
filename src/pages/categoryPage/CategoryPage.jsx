import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./categoryPage.scss";
import CardProduct from "../../components/products/CardProduct";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/free-mode";
// import required modules
import { Autoplay, Pagination, Navigation, FreeMode } from "swiper/modules";
import FinalProductLoading from "../../components/products/FinalProductLoading";
import PageTransition from "../../PageTransition";

function CategoryPage() {
  const { category } = useParams();
  console.log(category);
  const [categoryProduct, setCategoryProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      try {
        fetch(`https://dummyjson.com/products/category/${category}`)
          .then((res) => res.json())
          .then((data) => setCategoryProduct(data.products));
      } catch (error) {
        console.log("error" + error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [category]);
  console.log(categoryProduct);
  return (
    <PageTransition>
      <div className="category-products">
        {loading ? (
          <FinalProductLoading key={category} />
        ) : (
          <div className="container">
            <div className="top_slide">
              <h2>{category}</h2>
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
                {categoryProduct.map((item, index) => {
                  return (
                    <SwiperSlide key={index}>
                      <CardProduct data={item} />
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}

export default CategoryPage;
