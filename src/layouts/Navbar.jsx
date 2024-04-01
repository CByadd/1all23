import React, { useContext, useEffect, useState } from "react";
import styles from "../styles/Navbar.module.css";
import { Link } from "react-router-dom";
import { FaRegUser } from "react-icons/fa6";
import { IoCartOutline } from "react-icons/io5";
import { IoIosSearch } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { CiMenuBurger } from "react-icons/ci";
import { motion } from "framer-motion"; // Import motion from framer-motion
import { AppContext } from "../context/Context";

const Navbar = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const q = new URLSearchParams(location.search);
  const { setShowSideNavbar } = useContext(AppContext);
  const getSearchRequestText = q.get("query");
  const { setOpenSearchPage, setShowCart } = useContext(AppContext);

  useEffect(() => {
    setQuery(getSearchRequestText);
  }, [location.search]);

  useEffect(()=> {
    window.scrollTo({top:0,behavior:"instant"})
  },[])

  const searchQueryOnType = (e) => {
    if (query.trim() === "") {
      return navigate("/");
    }
    if (e.key === "Enter") {
      navigate(`/search?query=${query}`);
    }
  };

  const buttonSearch = () => {
    if (query.trim() === "") {
      navigate("/");
    } else {
      navigate(`/search?query=${query}`);
    }
  };

  return (
    <nav className={styles.container}>
      <motion.div // Wrap the text logo in a motion component
        initial={{ opacity: 0, y: -50 }} // Initial animation settings
        animate={{ opacity: 1, y: 0 }} // Animation settings when in view
        transition={{ duration: 0.5, delay: 0.2 }} // Transition duration
      >
        <div className={styles.ran}>
          <CiMenuBurger onClick={() => setShowSideNavbar(true)} />
          <motion.img // Wrap the image logo in a motion component
            src="/images/logo.png"
            alt=""
            initial={{ opacity: 0, scale: 0.5 }} // Initial animation settings
            animate={{ opacity: 1, scale: 1 }} // Animation settings when in view
            transition={{ duration: 0.5, delay: 0.1 }} // Transition duration
          />
        </div>
      </motion.div>
      <div className={styles.part_one}>
        <ul>
          <motion.li // Wrap each list item in a motion component
            initial={{ opacity: 0, y: -50 }} // Initial animation settings
            animate={{ opacity: 1, y: 0 }} // Animation settings when in view
            transition={{ duration: 0.5 }} // Transition duration
          >
            <Link to="/">Home</Link>
          </motion.li>
          <motion.li // Wrap each list item in a motion component
            initial={{ opacity: 0, y: -50 }} // Initial animation settings
            animate={{ opacity: 1, y: 0 }} // Animation settings when in view
            transition={{ duration: 0.5, delay: 0.1 }} // Transition duration
          >
            <Link to={"/search?query=all"}>Explore Products</Link>
          </motion.li>
          <motion.li // Wrap each list item in a motion component
            initial={{ opacity: 0, y: -50 }} // Initial animation settings
            animate={{ opacity: 1, y: 0 }} // Animation settings when in view
            transition={{ duration: 0.5, delay: 0.2 }} // Transition duration
          >
            <Link to="/about">About boAt</Link>
          </motion.li>
        </ul>
      </div>

      <div className={styles.part_two}>
        <div style={{ position: "relative" }} className={styles.input_div}>
          <input
            placeholder="Search headphones"
            type="text"
            value={query}
            onKeyDown={searchQueryOnType}
            onInput={(e) => setQuery(e.target.value)}
          />
          <IoIosSearch
            className={styles.search_icon}
            style={{ cursor: "pointer" }}
            onClick={buttonSearch}
          />
        </div>
        <div className={styles.main_option}>
          <button
            className={styles.search_icon_mob}
            onClick={() => setOpenSearchPage(true)}
          >
            <IoIosSearch style={{ fontSize: "30px" }} />
          </button>
          <motion.button // Wrap each button in a motion component
            initial={{ opacity: 0, scale: 0.5 }} // Initial animation settings
            animate={{ opacity: 1, scale: 1 }} // Animation settings when in view
            transition={{ duration: 0.5, delay: 0.1 }} // Transition duration
          >
            <FaRegUser style={{ fontSize: "23px" }} />
          </motion.button>
          <motion.button // Wrap each button in a motion component
            initial={{ opacity: 0, scale: 0.5 }} // Initial animation settings
            animate={{ opacity: 1, scale: 1 }} // Animation settings when in view
            transition={{ duration: 0.5, delay: 0.2 }} // Transition duration
            onClick={()=> setShowCart(true)}
          >
            <IoCartOutline style={{ fontSize: "31px" }} />
          </motion.button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
