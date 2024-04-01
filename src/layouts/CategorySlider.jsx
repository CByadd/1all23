import React, { useRef } from "react";
import styles from "../styles/CategorySlider.module.css";
import categories from "../json/categories.json";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import gsap from "gsap";

const CategorySlider = () => {
  const containerRef = useRef(null);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const randomX = () => {
    return Math.random() < 0.5 ? -1000 : 1000; // Randomly select either -1000 (from left) or 1000 (from right)
  };

  const smoothScroll = (direction) => {
    const container = containerRef.current;
    if (container) {
      const boxWidth = container.offsetWidth / categories.length;
      const scrollFraction = 5; // Adjust this value to control the scrolling distance
      const scrollStep =
        direction === "left"
          ? -boxWidth * scrollFraction
          : boxWidth * scrollFraction;
      container.scrollTo({
        left: container.scrollLeft + scrollStep,
        behavior: "smooth"
      });
    }
  };

  React.useEffect(() => {
    if (inView) {
      gsap.from(".category_item", {
        opacity: 0,
        y: 50,
        duration: 0.5,
        stagger: 0.1,
        ease: "power3.out"
      });
    }
  }, [inView]);

  const isSmallDevice = window.innerWidth <= 768;

  return (
    <div ref={ref}>
      {isSmallDevice ? (
        <div className={styles.container}>
          <button
            onClick={() => smoothScroll("left")}
            className={`${styles.prev} ${styles.btn}`}
          >
            {" "}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24">
              <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8.009 8.009 0 0 1-8 8z" />
              <path d="M13.293 7.293 8.586 12l4.707 4.707 1.414-1.414L11.414 12l3.293-3.293-1.414-1.414z" />
            </svg>
          </button>

          <div
            className={styles.category_box_container}
            ref={containerRef}
            style={{
              overflowX: "auto",
              display: "flex",
              scrollbarWidth: "none",
              msOverflowStyle: "none"
            }}
          >
            {categories.map((product, index) => (
              <div key={product.id} className={`${styles.category_box} category_item`}>
                <span className={styles.bg_circle}></span>
                <img src={product.image} alt={product.title} />
                <p className={styles.title}>{product.title}</p>
              </div>
            ))}
          </div>
          <button
            onClick={() => smoothScroll("right")}
            className={`${styles.next} ${styles.btn}`}
          >
            {" "}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24">
              <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8.009 8.009 0 0 1-8 8z" />
              <path d="M13.293 7.293 8.586 12l4.707 4.707 1.414-1.414L11.414 12l3.293-3.293-1.414-1.414z" />
            </svg>{" "}
          </button>
        </div>
      ) : (
        <motion.div
          className={styles.container}
          ref={ref}
          initial={{ opacity: 0, x: randomX() }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ type: "tween", stiffness: 260, damping: 10, duration: 0.7 }}
        >
          <button
            onClick={() => smoothScroll("left")}
            className={`${styles.prev} ${styles.btn}`}
          >
            {" "}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24">
              <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8.009 8.009 0 0 1-8 8z" />
              <path d="M13.293 7.293 8.586 12l4.707 4.707 1.414-1.414L11.414 12l3.293-3.293-1.414-1.414z" />
            </svg>
          </button>

          <div
            className={styles.category_box_container}
            ref={containerRef}
            style={{
              overflowX: "auto",
              display: "flex",
              scrollbarWidth: "none",
              msOverflowStyle: "none"
            }}
          >
            {categories.map((product, index) => (
              <motion.div
                key={product.id}
                className={`${styles.category_box} category_item`}
              >
                <span className={styles.bg_circle}></span>
                <img src={product.image} alt={product.title} />
                <p className={styles.title}>{product.title}</p>
              </motion.div>
            ))}
          </div>
          <button
            onClick={() => smoothScroll("right")}
            className={`${styles.next} ${styles.btn}`}
          >
            {" "}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24">
              <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8.009 8.009 0 0 1-8 8z" />
              <path d="M13.293 7.293 8.586 12l4.707 4.707 1.414-1.414L11.414 12l3.293-3.293-1.414-1.414z" />
            </svg>{" "}
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default CategorySlider;
