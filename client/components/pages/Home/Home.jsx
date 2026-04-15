import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { $api } from "../../../utils/axios.instance";

const defaultHomeContent = {
  heroTitle: "Добро пожаловать в Урюпинский зоопарк!",
  heroText:
    "Откройте для себя удивительный мир животных и проведите незабываемое время в кругу семьи!",
  heroImage:
    "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/27/77/66/caption.jpg?w=1200&h=1200&s=1",
  animalsCtaText: "Животные зоопарка",
  pricesCtaText: "Тарифы зоопарка",
};

function Home() {
  const [content, setContent] = useState(defaultHomeContent);

  useEffect(() => {
    $api
      .get("/cms/public/home")
      .then((response) => {
        if (response.data?.content) {
          setContent({ ...defaultHomeContent, ...response.data.content });
        }
      })
      .catch(() => {
        setContent(defaultHomeContent);
      });
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 text-center">
      <h1 className="mb-5 bg-gradient-to-r from-zoo-secondary to-zoo-primary bg-clip-text text-3xl font-semibold text-transparent md:text-5xl">
        {content.heroTitle}
      </h1>
      <div className="floating-hero mb-8">
        <img
          src={content.heroImage}
          alt="Урюпинский зоопарк"
          className="mx-auto h-[320px] max-w-full rounded-[14px] object-cover shadow-paper"
        />
      </div>
      <p className="mb-8 text-lg">
        {content.heroText}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/animals"
          className="btn-secondary"
        >
          {content.animalsCtaText}
        </Link>
        <Link
          to="/prices"
          className="btn-secondary"
        >
          {content.pricesCtaText}
        </Link>
      </div>
    </div>
  );
}

export default Home;