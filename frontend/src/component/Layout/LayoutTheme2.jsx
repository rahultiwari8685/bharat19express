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

      <SidebarAds />

      <ScrollTopButton />

      <TopBarTwo />

      <div className="border_black" />

      <LogoArea />
      <MainMenuTwo />
      <BreakingNews />
      <Outlet />

      {children}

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