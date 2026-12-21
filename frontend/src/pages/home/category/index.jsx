import React, { useState, useEffect } from "react";

import {
  useParams,
  useLocation,
  Navigate,
} from "react-router-dom";

import { useTranslation } from "react-i18next";

import WidgetTab from "../../../component/WidgetTab";
import WidgetTrendingNews from "../../../component/WidgetTrendingNews";
import FeatureNewsAll from "../../../component/FeatureNewsAll";
import BannerSection from "../../../component/BannerSection";

const API = "https://api.bharat19express.com";

function Category() {
  const { categorySlug } = useParams();
  const location = useLocation();

  const { t, i18n } = useTranslation();

  const [news, setNews] = useState([]);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchCategoryNews = async () => {
      try {
        setLoading(true);
        setError("");
        setNews([]);
        setCategory(null);

        if (!categorySlug) {
          throw new Error("Category is required");
        }

        const language =
          i18n.resolvedLanguage || "en";

        const res = await fetch(
          `${API}/api/news/category/${encodeURIComponent(
            categorySlug
          )}?page=1&limit=24&lang=${encodeURIComponent(
            language
          )}`,
          {
            signal: controller.signal,
          }
        );

        const data = await res.json();

        if (!res.ok || !data.status) {
          throw new Error(
            data.message || "Unable to load category"
          );
        }

        const allNews = Array.isArray(data.data)
          ? data.data
          : [];

        const articles = allNews.filter(
          (item) => Number(item.videoType) === 2
        );

        if (!controller.signal.aborted) {
          setNews(articles);
          setCategory(data.category);
        }

      } catch (err) {
        if (!controller.signal.aborted) {
          console.error("Category News Error:", err);

          setNews([]);
          setCategory(null);
          setError(
            err.message || "Unable to load news"
          );
        }

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchCategoryNews();

    return () => controller.abort();

  }, [categorySlug, i18n.resolvedLanguage]);

  /* LOADING STATE */

  if (loading) {
    return (
      <div className="container text-center py-5">
        <h3>
          {t("loading", {
            defaultValue: "Loading...",
          })}
        </h3>
      </div>
    );
  }

  /* ERROR STATE */

  if (error) {
    return (
      <div className="container text-center py-5">
        <h4>{error}</h4>
      </div>
    );
  }

  /* REDIRECT OLD CATEGORY ID URL */

  const canonicalPath = category?.slug
    ? `/${encodeURIComponent(category.slug)}`
    : null;

  if (
    canonicalPath &&
    location.pathname !== canonicalPath
  ) {
    return (
      <Navigate
        to={`${canonicalPath}${location.search}${location.hash}`}
        replace
      />
    );
  }

  /* CATEGORY PAGE */

  return (
    <>
      <div className="archives padding-top-30">
        <div className="container">
          <div className="row">

            {/* MAIN CONTENT */}

            <div className="col-md-6 col-lg-8">

              <div className="row">
                <div className="col-12">
                  <div className="categories_title">
                    <h5>
                      {t("category", {
                        defaultValue: "Category",
                      })}
                      :{" "}

                      <span
                        style={{
                          textTransform: "capitalize",
                        }}
                      >
                        {category?.name ||
                          categorySlug.replace(/-/g, " ")}
                      </span>
                    </h5>
                  </div>
                </div>
              </div>

              {news.length > 0 ? (
                <FeatureNewsAll features={news} />
              ) : (
                <div className="text-center py-5">
                  <h5>No articles found</h5>

                  <p>
                    No news articles are currently
                    available in this category.
                  </p>
                </div>
              )}

            </div>

            {/* SIDEBAR */}

            <div className="col-md-6 col-lg-4">

              {category?._id && (
                <WidgetTab
                  categoryId={category._id}
                />
              )}

              <WidgetTrendingNews />

            </div>

          </div>
        </div>
      </div>

      <BannerSection />
    </>
  );
}

export default Category;