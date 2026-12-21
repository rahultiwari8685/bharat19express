import Category from "../models/Category.js";
import { slugify } from "transliteration";

/* =========================================
   CATEGORY SLUG MAPPING
========================================= */

const CATEGORY_SLUGS = {
  "उत्तर प्रदेश": "uttar-pradesh",
  "अपराध": "crime",
  "दिल्ली": "delhi",
  "बिहार": "bihar",
  "उत्तराखंड": "uttarakhand",
  "राज्य": "states",
  "राष्ट्र": "national",
  "राष्ट्रीय": "national",
  "राजनीति": "politics",
  "व्यापार": "business",
  "कृषि": "agriculture",
  "स्वास्थ्य और कल्याण": "health",
  "नौकरियां और भर्ती": "jobs",
  "जनमत": "public-opinion",
  "खेल": "sports",
  "मनोरंजन": "entertainment",
  "शिक्षा": "education",
  "सरकारी योजनाएं": "government-schemes",
  "बैंकिंग, सब्सिडी और वित्तीय सहायता": "banking-finance",
  "भ्रष्टाचार": "corruption",
  "आध्यात्मिक समाचार": "spiritual",
  "जलवायु और मौसम": "weather",
  "तकनीकी": "technology",
  "पर्यटन और परिवहन": "tourism-transport",
};

/* =========================================
   RESERVED WEBSITE ROUTES
========================================= */

const RESERVED_SLUGS = new Set([
  "home",
  "login",
  "register",
  "search",
  "about",
  "contact",
  "career",
  "gallery",
  "privacy",
  "epaper",
  "features",
  "trending",
  "archive",
  "category",
  "news",
  "admin",
  "api",
  "post2",
  "post3",
  "video-post1",
  "video-post2",
  "video-post3",
  "audio-post1",
  "audio-post2",
  "audio-post3",
  "left-post2",
]);

/* =========================================
   HELPER FUNCTIONS
========================================= */

const generateSafeCategorySlug = (
  name,
  customSlug = ""
) => {
  const categoryName = name.trim().normalize("NFC");

  const source =
    customSlug.trim() ||
    CATEGORY_SLUGS[categoryName] ||
    categoryName;

  return slugify(source, {
    lower: true,
    separator: "-",
  })
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const normalizeShowInMenu = (value) => {
  return ["1", 1, true, "true"].includes(value)
    ? "1"
    : "0";
};

const isValidObjectId = (id) => {
  return (
    typeof id === "string" &&
    /^[a-f\d]{24}$/i.test(id)
  );
};

const isReservedSlug = (slug) => {
  return (
    RESERVED_SLUGS.has(slug) ||
    /^[a-f\d]{24}$/i.test(slug) ||
    /^category-[a-f\d]{24}$/i.test(slug)
  );
};

const handleCategoryError = (res, error) => {
  console.error("Category Error:", error);

  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Category name or slug already exists",
    });
  }

  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Something went wrong",
  });
};

/* =========================================
   CREATE CATEGORY
========================================= */

export const createCategory = async (req, res) => {
  try {
    let {
      name,
      slug: customSlug = "",
      parentCategory,
      position,
      showInMenu,
      meta_title,
      meta_desc,
    } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }

    if (typeof customSlug !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid category slug",
      });
    }

    name = name.trim();

    if (!parentCategory || parentCategory === "0") {
      parentCategory = null;
    }

    if (
      parentCategory &&
      !isValidObjectId(parentCategory)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid parent category ID",
      });
    }

    if (
      parentCategory &&
      !(await Category.exists({ _id: parentCategory }))
    ) {
      return res.status(404).json({
        success: false,
        message: "Parent category not found",
      });
    }

    const slug = generateSafeCategorySlug(
      name,
      customSlug
    );

    if (!slug) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid category slug",
      });
    }

    if (isReservedSlug(slug)) {
      return res.status(400).json({
        success: false,
        message: "This category slug is reserved",
      });
    }

    const existingCategory = await Category.findOne({
      slug,
    });

    if (existingCategory) {
      return res.status(409).json({
        success: false,
        message: "Category slug already exists",
      });
    }

    const category = await Category.create({
      name,
      slug,
      parentCategory,

      meta_title: meta_title || "",
      meta_desc: meta_desc || "",

      showInMenu: normalizeShowInMenu(showInMenu),

      position: Number(position) || 0,
    });

    const createdCategory = category.toObject();

    delete createdCategory.translations;

    return res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: createdCategory,
    });

  } catch (error) {
    return handleCategoryError(res, error);
  }
};

/* =========================================
   GET ALL CATEGORIES
========================================= */

export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find()
      .select("-translations")
      .populate("parentCategory", "name slug")
      .sort({
        position: 1,
        createdAt: -1,
      });

    return res.status(200).json({
      success: true,
      count: categories.length,
      data: categories,
    });

  } catch (error) {
    return handleCategoryError(res, error);
  }
};

/* =========================================
   UPDATE CATEGORY
========================================= */

export const updateCategory = async (req, res) => {
  try {
    const {
      id,
      name,
      slug: customSlug,
      parentCategory,
      showInMenu,
      position,
      meta_title,
      meta_desc,
    } = req.body;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Valid category ID required",
      });
    }

    const existingCategory = await Category.findById(id);

    if (!existingCategory) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const updateData = {};

    /* UPDATE CATEGORY NAME */

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Category name is required",
        });
      }

      updateData.name = name.trim();
    }

    /* UPDATE SLUG ONLY WHEN EXPLICITLY PROVIDED */

    if (customSlug !== undefined) {
      if (typeof customSlug !== "string") {
        return res.status(400).json({
          success: false,
          message: "Invalid category slug",
        });
      }

      if (
        customSlug.trim() &&
        customSlug.trim() !== existingCategory.slug
      ) {
        const newSlug = generateSafeCategorySlug(
          updateData.name || existingCategory.name,
          customSlug
        );

        if (!newSlug || isReservedSlug(newSlug)) {
          return res.status(400).json({
            success: false,
            message: "Invalid or reserved category slug",
          });
        }

        const duplicateSlug = await Category.findOne({
          slug: newSlug,
          _id: { $ne: id },
        });

        if (duplicateSlug) {
          return res.status(409).json({
            success: false,
            message: "Category slug already exists",
          });
        }

        updateData.slug = newSlug;
      }
    }

    /* UPDATE PARENT CATEGORY */

    if (parentCategory !== undefined) {
      const finalParent =
        !parentCategory || parentCategory === "0"
          ? null
          : parentCategory;

      if (finalParent && !isValidObjectId(finalParent)) {
        return res.status(400).json({
          success: false,
          message: "Invalid parent category ID",
        });
      }

      if (finalParent === id) {
        return res.status(400).json({
          success: false,
          message: "Category cannot be its own parent",
        });
      }

      if (
        finalParent &&
        !(await Category.exists({ _id: finalParent }))
      ) {
        return res.status(404).json({
          success: false,
          message: "Parent category not found",
        });
      }

      updateData.parentCategory = finalParent;
    }

    /* UPDATE MENU VISIBILITY */

    if (showInMenu !== undefined) {
      updateData.showInMenu =
        normalizeShowInMenu(showInMenu);
    }

    /* UPDATE POSITION */

    if (position !== undefined) {
      updateData.position = Number(position) || 0;
    }

    /* UPDATE SEO DETAILS */

    if (meta_title !== undefined) {
      updateData.meta_title = meta_title || "";
    }

    if (meta_desc !== undefined) {
      updateData.meta_desc = meta_desc || "";
    }

    /* SAVE UPDATED CATEGORY */

    const updated = await Category.findByIdAndUpdate(
      id,
      {
        $set: updateData,
      },
      {
        new: true,
        runValidators: true,
      }
    ).select("-translations");

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: updated,
    });

  } catch (error) {
    return handleCategoryError(res, error);
  }
};

/* =========================================
   DELETE CATEGORY
========================================= */

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.body;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Valid category ID is required",
      });
    }

    const deleted = await Category.findByIdAndDelete(id)
      .select("-translations");

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Category deleted successfully",
      data: deleted,
    });

  } catch (error) {
    return handleCategoryError(res, error);
  }
};

/* =========================================
   GET MENU CATEGORIES
========================================= */

export const getMenuCategories = async (req, res) => {
  try {
    const categories = await Category.find({
      showInMenu: "1",
    })
      .populate("parentCategory", "name slug")
      .sort({
        position: 1,
      })
      .select("name slug position parentCategory showInMenu");

    return res.status(200).json({
      success: true,
      data: categories,
    });

  } catch (error) {
    return handleCategoryError(res, error);
  }
};