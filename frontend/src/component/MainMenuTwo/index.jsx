import React, { useEffect, useState } from "react";
import FontAwesome from "../uiStyle/FontAwesome";
import { NavLink } from "react-router-dom";
import SidebarMenu from "../SidebarMenu";
import { useTranslation } from "react-i18next";

const mainMenuResponsiveCSS = `



  .b19-desktop-menu .main-nav > .row {
    min-height: 48px;
    align-items: center;
  }

  .b19-desktop-menu .main-nav nav.navbar {
    padding-top: 0 !important;
    padding-bottom: 0 !important;
    min-height: 48px;
  }

  .b19-desktop-menu .nav.navbar-nav {
    min-height: 48px;
    align-items: center !important;
  }

  .b19-desktop-menu .nav.navbar-nav > li {
    display: flex;
    align-items: center;
    height: 48px;
    margin: 0 !important;
    padding: 0 !important;
  }

  .b19-desktop-menu .nav.navbar-nav > li > a,
  .b19-desktop-menu .nav.navbar-nav > li > a.menu-dropdown {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center;
    height: 40px;
    padding: 0 10px !important;
    line-height: 1 !important;
    box-sizing: border-box;
    white-space: nowrap;
  }

  .b19-desktop-menu .date3,
  .b19-desktop-menu .date3 a {
    height: 48px;
    display: flex;
    align-items: center;
  }

  /* Hide mobile navigation on desktop */

  .b19-mobile-menu {
    display: none !important;
  }


  @media (max-width: 991.98px) {

    /* Completely hide original desktop menu */

    .b19-desktop-menu {
      display: none !important;
      visibility: hidden !important;
      height: 0 !important;
      min-height: 0 !important;
      margin: 0 !important;
      padding: 0 !important;
    }

    /* Independent mobile navigation bar */

    .b19-mobile-menu {
      position: relative !important;
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      flex-direction: row !important;
      flex-wrap: nowrap !important;

      width: 100% !important;
      max-width: 100% !important;
      min-height: 58px !important;
      height: 58px !important;

      padding: 8px 15px !important;
      margin: 0 !important;

      background: #17212c !important;
      border: none !important;
      box-shadow: none !important;
      box-sizing: border-box !important;
      transform: none !important;
      float: none !important;
    }

    /* Remove unwanted theme pseudo-elements */

    .b19-mobile-menu::before,
    .b19-mobile-menu::after,
    .b19-mobile-trigger::before,
    .b19-mobile-trigger::after {
      content: none !important;
      display: none !important;
    }

    /* Hamburger button */

    .b19-mobile-trigger {
      position: static !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;

      flex: 0 0 46px !important;
      width: 46px !important;
      height: 42px !important;

      padding: 0 !important;
      margin: 0 !important;

      top: auto !important;
      bottom: auto !important;
      left: auto !important;
      right: auto !important;

      background: #e64d00 !important;
      color: #ffffff !important;

      border: none !important;
      border-radius: 4px !important;
      box-shadow: none !important;
      transform: none !important;

      font-size: 20px !important;
      line-height: 1 !important;
      cursor: pointer;
    }

    .b19-mobile-trigger i {
      color: #ffffff !important;
      font-size: 20px !important;
      line-height: 1 !important;
      margin: 0 !important;
    }

    /* Mobile search button */

    .b19-mobile-search {
      position: static !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;

      flex: 0 0 42px !important;
      width: 42px !important;
      height: 42px !important;

      padding: 0 !important;
      margin: 0 !important;

      background: transparent !important;
      color: #ffffff !important;

      border: none !important;
      border-radius: 0 !important;
      box-shadow: none !important;

      font-size: 18px !important;
      line-height: 1 !important;
      text-decoration: none !important;
      transform: none !important;
    }

    .b19-mobile-search i {
      color: #ffffff !important;
      font-size: 18px !important;
      margin: 0 !important;
    }

    /* Mobile navigation container */

    .b19-navigation-container {
      position: relative;
      width: 100%;
      max-width: 100%;
      box-sizing: border-box;
      margin-bottom: 0 !important;
    }
  }

  /* Very small mobile screens */

  @media (max-width: 360px) {

    .b19-mobile-menu {
      padding: 8px 12px !important;
    }

    .b19-mobile-trigger {
      flex-basis: 42px !important;
      width: 42px !important;
      height: 40px !important;
    }

    .b19-mobile-search {
      width: 40px !important;
      height: 40px !important;
      flex-basis: 40px !important;
    }
  }
`;

const MainMenuTwo = () => {
  const API = "https://api.bharat19express.com";

  const { t } = useTranslation();

  const [menuItems, setMenuItems] = useState([]);
  const [sideShow, setSideShow] = useState(false);


  useEffect(() => {
    getMenu();
  }, []);

  const getMenu = async () => {
    try {
      const res = await fetch(
        `${API}/api/categories/menu`
      );

      if (!res.ok) {
        throw new Error("Failed to fetch menu categories");
      }

      const data = await res.json();

      if (data.success && Array.isArray(data.data)) {
        setMenuItems(data.data);
      }
    } catch (error) {
      console.error("Menu Error:", error);
    }
  };


  const parentMenus = menuItems.filter(
    (item) => item.parentCategory === null
  );


  const getChildren = (parentId) => {
    return menuItems.filter(
      (item) => item.parentCategory?._id === parentId
    );
  };


  const visibleMenus = parentMenus.slice(0, 8);

  const moreMenus = parentMenus.slice(8);

  return (
    <>
      <style>{mainMenuResponsiveCSS}</style>

      <div className="container b19-navigation-container">


        <div className="main-menu b19-desktop-menu">

          <div className="main-nav clearfix is-ts-sticky">

            <div className="row justify-content-between">

              <nav className="navbar navbar-expand-lg col-lg-11 align-self-center">

                <div className="site-nav-inner">

                  <div
                    id="navbarSupportedContent"
                    className="collapse navbar-collapse navbar-responsive-collapse"
                  >

                    <ul
                      className="nav navbar-nav"
                      id="scroll"
                      style={{
                        alignItems: "center",
                        minHeight: "42px",
                      }}
                    >

                      {/* Home Menu */}

                      <li
                        className="nav-item"
                        style={{
                          margin: 0,
                          padding: 0,
                          listStyle: "none",
                        }}
                      >
                        <NavLink
                          to="/"
                          end
                          style={({ isActive }) => ({
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "5px",
                            height: "40px",
                            padding: "0 10px",
                            lineHeight: 1,
                            boxSizing: "border-box",
                            backgroundColor: isActive
                              ? "#e31e24"
                              : "transparent",
                            color: "#fff",
                            borderRadius: "4px",
                            fontSize: "14px",
                            fontWeight: 700,
                            textDecoration: "none",
                            whiteSpace: "nowrap",
                          })}
                        >
                          <FontAwesome name="home" />

                          <span>{t("home")}</span>

                        </NavLink>
                      </li>

                      {/* Main Categories */}

                      {visibleMenus.map((parent) => {
                        const children = getChildren(
                          parent._id
                        );

                        return (
                          <li
                            key={parent._id}
                            className={`nav-item ${
                              children.length > 0
                                ? "dropdown"
                                : ""
                            }`}
                          >

                            <NavLink
                              to={`/category/${parent._id}`}
                              className="menu-dropdown"
                            >
                              {parent.name}
                            </NavLink>

                            {/* Child Category Dropdown */}

                            {children.length > 0 && (
                              <ul
                                className="dropdown-menu"
                                role="menu"
                              >
                                {children.map((child) => (
                                  <li key={child._id}>

                                    <NavLink
                                      to={`/category/${child._id}`}
                                    >
                                      {child.name}
                                    </NavLink>

                                  </li>
                                ))}
                              </ul>
                            )}

                          </li>
                        );
                      })}

                      {/* More Categories */}

                      {moreMenus.length > 0 && (
                        <li className="nav-item dropdown">

                          <NavLink
                            to="#"
                            onClick={(e) => e.preventDefault()}
                            className="menu-dropdown"
                          >
                            अधिक

                            <FontAwesome name="angle-down" />

                          </NavLink>

                          <ul
                            className="dropdown-menu"
                            role="menu"
                          >

                            {moreMenus.map((parent) => {
                              const children = getChildren(
                                parent._id
                              );

                              return (
                                <li
                                  key={parent._id}
                                  className={
                                    children.length > 0
                                      ? "dropdown-submenu"
                                      : ""
                                  }
                                >

                                  <NavLink
                                    to={`/category/${parent._id}`}
                                  >
                                    {parent.name}
                                  </NavLink>

                                  {children.length > 0 && (
                                    <ul className="dropdown-menu">

                                      {children.map((child) => (
                                        <li key={child._id}>

                                          <NavLink
                                            to={`/category/${child._id}`}
                                          >
                                            {child.name}
                                          </NavLink>

                                        </li>
                                      ))}

                                    </ul>
                                  )}

                                </li>
                              );
                            })}

                          </ul>

                        </li>
                      )}

                    </ul>

                  </div>

                </div>

              </nav>

              {/* Desktop Search */}

              <div
                className="col-lg-1 text-right align-self-center"
                style={{
                  background: "transparent",
                }}
              >

                <div
                  className="date3"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    gap: "12px",
                    background: "transparent",
                  }}
                >

                  <NavLink
                    to="/search"
                    aria-label="Search news"
                    title="Search"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "42px",
                      height: "34px",
                      color: "#fff",
                      fontSize: "17px",
                      textDecoration: "none",
                    }}
                  >
                    <FontAwesome name="search" />
                  </NavLink>

                </div>

              </div>

            </div>

          </div>

        </div>

        <div className="b19-mobile-menu">

          <button
            type="button"
            className="b19-mobile-trigger"
            onClick={() => setSideShow(true)}
            aria-label="Open navigation menu"
            aria-expanded={sideShow}
          >
            <FontAwesome name="bars" />
          </button>


          <NavLink
            to="/search"
            className="b19-mobile-search"
            aria-label="Search news"
            title="Search"
          >
            <FontAwesome name="search" />
          </NavLink>

        </div>

      </div>

      {sideShow && (
        <SidebarMenu
          className="themeBlue"
          sideShow={sideShow}
          setSideShow={setSideShow}
          menus={menuItems}
        />
      )}

    </>
  );
};

export default MainMenuTwo;