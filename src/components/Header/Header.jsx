
import "./Header.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

import { LiaUserSolid } from "react-icons/lia";

import { navItems } from "../../data/Data";

import Banner from "../../common/Banner/Banner";
import Logo from "../../common/Logo/Logo";
import Search from "../../common/Search/Search";
import Cart from "../../common/Cart/Cart";
import Navigation from "../../common/Navigation/Navigation";
import MobileMenu from "../../common/MobileMenu/MobileMenu";
import HamburgerButton from "../../common/HamburgerButton/HamburgerButton";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 100) {
        setShowHeader(false);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up
        setShowHeader(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down
        setShowHeader(false);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const headerContent = (
    <div className="wrapper">
      <Banner />

      <div className="navigation">

        <HamburgerButton
          onClick={() => setMenuOpen(true)}
        />

        <Logo />

        <Navigation />

        <div className="nav-icons">
          <Search />

          <LiaUserSolid
            className="user-icon"
            onClick={() => navigate("/signin")}
            style={{ cursor: "pointer" }}
          />

          <Cart />
        </div>
      </div>

      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        navItems={navItems}
      />
    </div>
  );

  return (
    <>
      {/* ORIGINAL HEADER - PRESERVES PAGE SPACE */}
      <header className="header-container">
        {headerContent}
      </header>

      {/* FIXED HEADER - APPEARS WHEN SCROLLING UP */}
      <header
        className={`header-scroll-container ${showHeader ? "header-scroll-visible" : ""
          }`}
      >
        {headerContent}
      </header>
    </>
  );
};

export default Header;
