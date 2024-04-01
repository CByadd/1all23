import React, { useEffect, useRef, useState } from "react";
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";
import styles from "../styles/ProductSlider.module.css";
import ReactPlayer from "react-player";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import DealCounter from "./DealCounter";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const ProductSlider = ({ data, type, highlight, tittle, counter }) => {
  const sliderRef = useRef(null);
  const [nextBtn, setNextBtn] = useState(false);
  const [prevBtn, setPrevBtn] = useState(false);
  const [selectedVid, setSelectedVid] = useState(100);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const randomX = () => {
    return Math.random() < 0.5 ? -1000 : 1000; // Randomly select either -1000 (from left) or 1000 (from right)
  };

  const updateButtonState = () => {
    const container = sliderRef.current;
    const hasNext =
      container.scrollLeft + container.clientWidth < container.scrollWidth - 1;
    setNextBtn(hasNext);

    const hasPrev = container.scrollLeft > 0;
    setPrevBtn(hasPrev);
  };

  const handleNextClick = () => {
    updateButtonState();
    sliderRef.current.scrollBy({
      left: sliderRef.current.clientWidth,
      behavior: "smooth",
    });
  };

  const handlePrevClick = () => {
    updateButtonState();
    sliderRef.current.scrollBy({
      left: -sliderRef.current.clientWidth,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (sliderRef.current) {
      const ref = sliderRef.current;
      const handleScroll = () => {
        updateButtonState();
      };
      sliderRef.current.addEventListener("scroll", handleScroll);
      window.addEventListener("resize", handleScroll);
      handleScroll();
      return () => {
        ref.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", handleScroll);
      };
    }
  }, []);

  useEffect(() => {
    console.log("inView:", inView);
  }, [inView]);

  const isSmallDevice = window.innerWidth <= 768;

  return (
    <div ref={ref}>
      {isSmallDevice ? (
        <div className={styles.slider} ref={sliderRef}>
          {prevBtn ? (
            <button
              onClick={handlePrevClick}
              className={`${styles.prev} ${styles.btn}`}
            >
              <AiOutlineLeft />
            </button>
          ) : null}

          <div className={`${styles.slider_container} ${styles.grid_container}`}>
            {data.map((data, index) => {
              return (
                <div key={index}>
                  {type === "product-slider" ? (
                    <div className={styles.product_container}>
                      <div className={styles.product_img}>
                        <img src={data.url} alt="" />
                        {data.tag && (
                          <span className={styles.tag}>{data.tag}</span>
                        )}

                        {/* Product Review section */}
                        <div className={styles.product_review}>
                          <p>⭐{3.6}</p>
                          <span>|</span>
                          <p
                            style={{
                              display: "flex",
                              alignItems: "center",
                            }}
                          >
                            {40}{" "}
                            <RiVerifiedBadgeFill
                              style={{
                                fontSize: "13px",
                                marginLeft: "2px",
                                color: "#00da00",
                              }}
                            />
                          </p>
                        </div>
                      </div>

                      <div className={styles.details}>
                        <p>{data.name}</p>
                        <div className={styles.seprator}>
                          <div>
                            <div className={styles.pricing}>
                              <span className={styles.price}>
                                ₹{data.price.toLocaleString()}.00
                              </span>
                              <span className={styles.before_discount}>
                                {Number(
                                  (
                                    data.price /
                                    (1 - data.discountp / 100)
                                  ).toFixed(0)
                                ).toLocaleString()}
                                .00
                              </span>
                              <span className={styles.discountp}>
                                {data.discountp}% off
                              </span>
                            </div>
                            <button>Add to cart</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className={styles.vid_box}>
                      <div
                        key={index}
                        className={styles.vid_container}
                        onMouseEnter={() => setSelectedVid(index)}
                        onMouseLeave={() => setSelectedVid(100)}
                      >
                        <ReactPlayer
                          muted={true}
                          loop={true}
                          width={"50vw"}
                          height={"50vw"}
                          playing={index === selectedVid}
                          url={data.url}
                        />
                      </div>
                      <p>{data.type}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {nextBtn ? (
            <button
              onClick={handleNextClick}
              className={`${styles.next} ${styles.btn}`}
            >
              <AiOutlineRight />
            </button>
          ) : null}
        </div>
      ) : (
        <motion.section
          initial={{ opacity: 0, x: randomX() }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ type: "tween", stiffness: 260, damping: 10, duration: 0.7, ease: "easeInOut" }}
        >
          {tittle && highlight ? (
            <h2>
              {tittle}{" "}
              <span className={styles.under_line}>{`${highlight}`}</span>
            </h2>
          ) : null}

          {counter ? <DealCounter /> : null}
          <div className={styles.slider} ref={sliderRef}>
            {prevBtn ? (
              <button
                onClick={handlePrevClick}
                className={`${styles.prev} ${styles.btn}`}
              >
                <AiOutlineLeft />
              </button>
            ) : null}

            <div className={`${styles.slider_container} ${styles.grid_container}`}>
              {data.map((data, index) => {
                return (
                  <div key={index}>
                    {type === "product-slider" ? (
                      <div className={styles.product_container}>
                        <div className={styles.product_img}>
                          <img src={data.url} alt="" />
                          {data.tag && (
                            <span className={styles.tag}>{data.tag}</span>
                          )}

                          {/* Product Review section */}
                          <div className={styles.product_review}>
                            <p>⭐{3.6}</p>
                            <span>|</span>
                            <p
                              style={{
                                display: "flex",
                                alignItems: "center",
                              }}
                            >
                              {40}{" "}
                              <RiVerifiedBadgeFill
                                style={{
                                  fontSize: "13px",
                                  marginLeft: "2px",
                                  color: "#00da00",
                                }}
                              />
                            </p>
                          </div>
                        </div>

                        <div className={styles.details}>
                          <p>{data.name}</p>
                          <div className={styles.seprator}>
                            <div>
                              <div className={styles.pricing}>
                                <span className={styles.price}>
                                  ₹{data.price.toLocaleString()}.00
                                </span>
                                <span className={styles.before_discount}>
                                  {Number(
                                    (
                                      data.price /
                                      (1 - data.discountp / 100)
                                    ).toFixed(0)
                                  ).toLocaleString()}
                                  .00
                                </span>
                                <span className={styles.discountp}>
                                  {data.discountp}% off
                                </span>
                              </div>
                              <button>Add to cart</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className={styles.vid_box}>
                        <div
                          key={index}
                          className={styles.vid_container}
                          onMouseEnter={() => setSelectedVid(index)}
                          onMouseLeave={() => setSelectedVid(100)}
                        >
                          <ReactPlayer
                            muted={true}
                            loop={true}
                            width={"50vw"}
                            height={"50vw"}
                            playing={index === selectedVid}
                            url={data.url}
                          />
                        </div>
                        <p>{data.type}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {nextBtn ? (
              <button
                onClick={handleNextClick}
                className={`${styles.next} ${styles.btn}`}
              >
                <AiOutlineRight />
              </button>
            ) : null}
          </div>
        </motion.section>
      )}
    </div>
  );
};

export default ProductSlider;
