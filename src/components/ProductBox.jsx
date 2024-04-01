import React, { useState } from 'react';
import styles from "../styles/ProductBox.module.css";
import productData from "../json/SearchResult.json";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { motion } from "framer-motion";
import gsap from "gsap";

const ProductBox = ({ changePermit, min, product, productIndex }) => {
  const [selectedColorIndices, setSelectedColorIndices] = useState(Array(productData.length).fill(0));

  const handleColorClick = (productIndex, colorIndex) => {
    setSelectedColorIndices(prevIndices => {
      const newIndices = [...prevIndices];
      newIndices[productIndex] = colorIndex;
      return newIndices;
    });

    const selectedColor = productData[productIndex].availableColors[colorIndex];
    const newProductData = [...productData];
    newProductData[productIndex].image = selectedColor.image;

    // setProductData(newProductData); 
  };

  React.useEffect(() => {
    gsap.from(".product_box_item", {
      opacity: 0,
      y: 50,
      duration: 0.7,
      stagger: 0.1,
      ease: "power3.out"
    });
  }, []);

  return (
    <motion.div
      key={productIndex}
      className={styles.product_box_item}
      style={{ height: min ? `${min}px` : 'auto' }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.product_img}>
        <img src={product.image} alt={product.name} />
        <p className={styles.tag}>{product.tag}</p>
        <div className={styles.product_review}>
          <p>⭐{product.reviewStars}</p>
          <span>|</span>
          <p style={{ display: "flex", alignItems: "center" }}>{product.reviews} <RiVerifiedBadgeFill style={{ fontSize: "13px", marginLeft: "2px", color: "#00da00" }} /></p>
        </div>
      </div>
      <div className={styles.product_box_content}>
        <div className={styles.product_box_info}>
          <h1>{product.name}</h1>
          <div className={styles.product_price}>
            <p className={styles.discount}>₹{(product.discountprice).toLocaleString()}</p>
            <p className={styles.discounto}>₹{(product.originalPrice).toLocaleString()}</p>
            <p className={styles.discountp}> {product.discount}% off</p>
          </div>
        </div>
        <div className={styles.product_box_colors}>
          <div className={styles.product_specialities}>
            {product.specialities.map((speciality, index) => (
              <span key={index}>{speciality} |</span>
            ))}
          </div>
          {product.availableColors ? (
            <div className={styles.product_colors}>
              <ul>
                {product.availableColors.map((color, colorIndex) => (
                  <button
                    className={styles.color_button}
                    key={colorIndex}
                    onClick={() => handleColorClick(productIndex, colorIndex)}
                    style={{
                      backgroundColor: color.color,
                      border: selectedColorIndices[productIndex] === colorIndex ? '2px solid red' : 'none'
                    }}
                  >
                    <span style={{ backgroundColor: color.color }}></span>
                  </button>
                ))}
              </ul>
            </div>
          ) : (
            <p className={styles.engraven}></p>
          )}
        </div>
      </div>
      <button className={`${changePermit ? styles.remove_cart : styles.view_product} ${styles.btn_btn}`}>
        {changePermit ? "Remove from Cart" : "View Product"}
      </button>
    </motion.div>
  );
};

export default ProductBox;
