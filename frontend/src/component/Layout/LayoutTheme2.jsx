import React from "react";
import PropTypes from "prop-types";

import {
  Outlet,
  useLocation,
  matchPath,
} from "react-router-dom";

import SidebarAds from "../../component/SidebarAds";
import TopBarTwo from "../../component/TopBarTwo";
import MainMenuTwo from "../../component/MainMenuTwo";
import FooterAreaTwo from "../../component/FooterAreaTwo";

import ScrollTopButton from "../ScrollTopButton";
import LogoArea from "../LogoArea";
import BreakingNews from "../BreakingNews";

const LayoutTheme2 = ({ children }) => {
  const { pathname } = useLocation();

  // Check whether this is the Career page
  const isCareerPage = Boolean(
    matchPath(
      {
        path: "/career",
        end: true,
      },
      pathname
    )
  );

  return (
    <div className="theme-3 theme3_bg">

      {/* Hide sidebar advertisements only on Career page */}

      {/* {!isCareerPage && <SidebarAds />} */}
      <SidebarAds />

      {/* Scroll to Top */}

      <ScrollTopButton />

      {/* Main Website Top Header */}

      <TopBarTwo />

      <div className="border_black" />

      {/* Main Website Logo and Banner Advertisement */}

      <LogoArea />

      {/* Main Website Navigation */}

      <MainMenuTwo />

      {/* Breaking News */}

      <BreakingNews />

      {/* Page Content */}

      <Outlet />

      {children}

      {/* Main Website Footer */}

      <div id="b19-footer-boundary">

        <FooterAreaTwo />

      </div>

    </div>
  );
};

LayoutTheme2.propTypes = {
  children: PropTypes.node,
};

export default LayoutTheme2;