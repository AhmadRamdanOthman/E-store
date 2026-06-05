import React from "react";
import HeroSlider from "../../HeroSlider";
import FinalProduct from "../../components/products/FinalProduct";
import FinalProductLoading from "../../components/products/FinalProductLoading";
import { useEffect, useState } from "react";
import PageTransition from "../../PageTransition";
const categories = [
  "smartphones",
  "mobile-accessories",
  "laptops",
  "tablets",
  "sports-accessories",
  "sunglasses",
];
function Home() {
  const [products, setProducts] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const results = await Promise.all(
          categories.map(async (category) => {
            const res = await fetch(
              `https://dummyjson.com/products/category/${category}`,
            );
            const data = await res.json();
            return { [category]: data.products };
          }),
        );

        const productsData = Object.assign(...results);
        setProducts(productsData);
      } catch (err) {
        console.log("error is" + err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, []);


  return (
    <PageTransition>
      <HeroSlider />
      {isLoading
        ? categories.map((category, index) => {
            return <FinalProductLoading key={index} />;
          })
        : categories.map((category, index) => {
            return (
              <FinalProduct
                key={index}
                title={category}
                data={products[category]}
              />
            );
          })}
    </PageTransition>
  );
}

export default Home;
