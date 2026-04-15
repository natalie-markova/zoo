const express = require("express");
const cmsRouter = express.Router();
const verifyAccessToken = require("../middleware/verifyAccessToken");
const { CmsPages } = require("../db/models");

function ensureAdmin(req, res, next) {
  if (!res.locals.user || res.locals.user.role !== "admin") {
    return res.status(403).json({ error: "Недостаточно прав" });
  }
  return next();
}

const defaultHomeContent = {
  heroTitle: "Добро пожаловать в Урюпинский зоопарк!",
  heroText:
    "Откройте для себя удивительный мир животных и проведите незабываемое время в кругу семьи!",
  heroImage:
    "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/27/77/66/caption.jpg?w=1200&h=1200&s=1",
  animalsCtaText: "Животные зоопарка",
  pricesCtaText: "Тарифы зоопарка",
};

const connectedCmsSlugs = ["home", "animals", "prices"];

const defaultCmsPages = [
  {
    slug: "home",
    title: "Главная страница",
    content: defaultHomeContent,
  },
  {
    slug: "animals",
    title: "Страница животных",
    content: {
      pageTitle: "Животные зоопарка",
    },
  },
  {
    slug: "prices",
    title: "Страница тарифов",
    content: {
      pageTitle: "Тарифы",
      weekdayTitle: "Будние дни",
      weekendTitle: "Выходные дни",
      weekendInfoText: "Экскурсии в выходные дни не проводятся.",
      weekdayWorkAdult: "800",
      weekdayWorkChild: "600",
      weekdayYearAdult: "10000",
      weekdayYearChild: "8000",
      weekdayFamilyAdult: "4500",
      weekdayFamilyChild: "4500",
      weekdayTourAdult: "1200",
      weekdayTourChild: "1000",
      weekendRegularAdult: "1000",
      weekendRegularChild: "800",
      weekendFamilyAdult: "5500",
      weekendFamilyChild: "5500",
    },
  }
];

async function ensureDefaultCmsPages() {
  await Promise.all(
    defaultCmsPages.map((page) =>
      CmsPages.findOrCreate({
        where: { slug: page.slug },
        defaults: {
          title: page.title,
          content: page.content,
          is_published: true,
        },
      })
    )
  );
}

cmsRouter.get("/public/:slug", async (req, res) => {
  try {
    const page = await CmsPages.findOne({
      where: { slug: req.params.slug, is_published: true },
    });
    if (!page) {
      return res.status(404).json({ error: "Страница не найдена" });
    }
    return res.json(page);
  } catch (error) {
    console.log("Ошибка получения CMS страницы:", error.message);
    return res.status(500).json({ error: "Internal server error" });
  }
});

cmsRouter.use(verifyAccessToken, ensureAdmin);

cmsRouter.get("/pages", async (_, res) => {
  try {
    await ensureDefaultCmsPages();

    const pages = await CmsPages.findAll({
      where: { slug: connectedCmsSlugs },
      order: [["updatedAt", "DESC"]],
    });
    return res.json(pages);
  } catch (error) {
    console.log("Ошибка получения CMS страниц:", error.message);
    return res.status(500).json({ error: "Internal server error" });
  }
});

cmsRouter.get("/pages/:id", async (req, res) => {
  try {
    const page = await CmsPages.findByPk(req.params.id);
    if (!page || !connectedCmsSlugs.includes(page.slug)) {
      return res.status(404).json({ error: "Страница не найдена" });
    }
    return res.json(page);
  } catch (error) {
    console.log("Ошибка получения CMS страницы:", error.message);
    return res.status(500).json({ error: "Internal server error" });
  }
});

cmsRouter.post("/pages", async (req, res) => {
  return res.status(403).json({
    error: "Создание новых страниц отключено. Доступны только подключенные страницы: home, animals, prices",
  });
});

cmsRouter.put("/pages/:id", async (req, res) => {
  try {
    const page = await CmsPages.findByPk(req.params.id);
    if (!page || !connectedCmsSlugs.includes(page.slug)) {
      return res.status(404).json({ error: "Страница не найдена" });
    }
    const { title, content, is_published } = req.body;
    await page.update({
      title: title ?? page.title,
      content: content ?? page.content,
      is_published:
        typeof is_published === "boolean" ? is_published : page.is_published,
    });
    return res.json(page);
  } catch (error) {
    console.log("Ошибка обновления CMS страницы:", error.message);
    return res.status(400).json({ error: "Не удалось обновить страницу" });
  }
});

cmsRouter.delete("/pages/:id", async (req, res) => {
  return res.status(403).json({
    error: "Удаление CMS-страниц отключено",
  });
});

module.exports = cmsRouter;
