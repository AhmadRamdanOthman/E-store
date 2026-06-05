import React from "react";
import { data, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./productDetails.scss";
import "./ProductDetailsLoading";

import ProductDetailsLoading from "./ProductDetailsLoading";
import FinalProduct from "../../components/products/FinalProduct";
import ProductImgs from "./ProductImgs";
import ProductInfo from "./ProductInfo";
import PageTransition from "../../PageTransition";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingRelatedProducts, setLoadingRelatedProducts] = useState(true);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const result = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await result.json();
        setProduct(data);
      } catch (error) {
        console.log("the error" + error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (!product) return;
    const fetchRelatedProducts = async () => {
      try {
        const result = await fetch(
          `https://dummyjson.com/products/category/${product.category}`,
        );
        const data = await result.json();
        setRelatedProducts(data.products);
      } catch (error) {
        console.log("the error" + error);
      } finally {
        setLoadingRelatedProducts(false);
      }
    };
    fetchRelatedProducts();
  }, [product]);

  if (!product) return <p>Product not found</p>;
  return (
    <PageTransition key={id}>
      {isLoading ? (
        <ProductDetailsLoading />
      ) : (
        <div className="item_details">
          <div className="container">
            <ProductImgs product={product} />
            <ProductInfo product={product} />
          </div>
        </div>
      )}

      {loadingRelatedProducts ? (
        <p>Loading...</p>
      ) : (
        <FinalProduct
          key={product.category}
          data={relatedProducts}
          title={product.category}
        />
      )}
    </PageTransition>
  );
}

export default ProductDetails;
