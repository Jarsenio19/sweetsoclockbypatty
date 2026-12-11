
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";

import { dropdownData, navItems } from "../../data/Data";

import "./Navigation.css";

const Navigation = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navRef = useRef(null);
  const navigate = useNavigate();

  // CLOSE DROPDOWN WHEN CLICKING OUTSIDE
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        navRef.current &&
        !navRef.current.contains(event.target)
      ) {
        setActiveDropdown(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // TOGGLE DROPDOWN
  const toggleDropdown = (key) => {
    setActiveDropdown((prev) =>
      prev === key ? null : key
    );
  };

  // CLOSE DROPDOWN
  const closeDropdown = () => {
    setActiveDropdown(null);
  };

  // HANDLE MAIN NAVIGATION
  const handleNavigation = (item) => {
    if (item.path) {
      closeDropdown();
      navigate(item.path);
    } else {
      toggleDropdown(item.key);
    }
  };

  // HANDLE DROPDOWN LINK NAVIGATION
  const handleDropdownNavigation = (link) => {
    if (link.path) {
      navigate(link.path);
      closeDropdown();
      return;
    }

    const category = link.category;

    if (!category) return;

    if (category === "all") {
      navigate("/shop");
    } else {
      navigate(`/shop?category=${category}`);
    }

    closeDropdown();
  };

  return (
    <nav className="primary-nav" ref={navRef}>
      <ul className="fw-semi-bold">

        {navItems.map((item) => {
          const isActive = activeDropdown === item.key;

          const columns =
            dropdownData[item.key]?.columns ?? [];

          return (
            <li
              className="nav-item"
              key={item.key}
              onMouseEnter={() => {
                if (dropdownData[item.key]) {
                  setActiveDropdown(item.key);
                }
              }}
              onMouseLeave={closeDropdown}
            >

              {/* NAVIGATION BUTTON */}

              <button
                type="button"
                className={`nav-link ${isActive ? "active" : ""}`}
                onClick={() => handleNavigation(item)}
                aria-expanded={isActive}
                aria-controls={`dropdown-${item.key}`}
              >
                {item.label}
              </button>

              {/* DROPDOWN */}

              {dropdownData[item.key] && (
                <div
                  id={`dropdown-${item.key}`}
                  className={`nav-dropdown ${isActive ? "show" : ""}`}
                >

                  {columns.map((column, index) => (
                    <div
                      className="dropdown-column"
                      key={`${item.key}-${index}`}
                    >

                      <h4>{column.title}</h4>

                      <ul>

                        {column.links.map((link, linkIndex) => (
                          <li
                            key={`${item.key}-${index}-${linkIndex}`}
                            onClick={() =>
                              handleDropdownNavigation(link)
                            }
                          >

                            {linkIndex === column.links.length - 1 ? (
                              <strong>{link.label}</strong>
                            ) : (
                              link.label
                            )}

                          </li>
                        ))}

                      </ul>

                    </div>
                  ))}

                </div>
              )}

            </li>
          );
        })}

      </ul>
    </nav>
  );
};

export default Navigation;
