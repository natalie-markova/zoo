import { useState, useEffect } from "react";
import { $api } from "../../../utils/axios.instance";

function Spinner() {
  return (
    <div
      className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-zoo-primary border-t-transparent"
      role="status"
      aria-label="Загрузка"
    />
  );
}

function Prices() {
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState({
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
  });

  useEffect(() => {
    $api
      .get("/cms/public/prices")
      .then((response) => {
        if (response.data?.content) {
          setContent((prev) => ({ ...prev, ...response.data.content }));
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const weekdayRows = [
    {
      label: "Пн-Пт",
      adult_price: content.weekdayWorkAdult,
      child_price: content.weekdayWorkChild,
    },
    {
      label: "Годовой абонемент",
      adult_price: content.weekdayYearAdult,
      child_price: content.weekdayYearChild,
    },
    {
      label: "Семейный абонемент",
      adult_price: content.weekdayFamilyAdult,
      child_price: content.weekdayFamilyChild,
    },
    {
      label: "Экскурсионный билет",
      adult_price: content.weekdayTourAdult,
      child_price: content.weekdayTourChild,
    },
  ];

  const weekendRows = [
    {
      label: "Сб-Вс",
      adult_price: content.weekendRegularAdult,
      child_price: content.weekendRegularChild,
    },
    {
      label: "Семейный абонемент",
      adult_price: content.weekendFamilyAdult,
      child_price: content.weekendFamilyChild,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-5">
      {loading ? (
        <div className="py-10 text-center">
          <Spinner />
        </div>
      ) : (
        <div>
          <h1 className="mb-8 text-center text-3xl font-semibold text-zoo-secondary">{content.pageTitle}</h1>

          <div className="mb-10">
            <h2 className="mb-5 text-xl font-semibold text-zoo-secondary">{content.weekdayTitle}</h2>
            <div className="overflow-x-auto rounded-xl border border-zoo-primary/15 bg-zoo-paper/95 shadow-paper">
              <table className="min-w-full divide-y divide-gray-200 text-sm" aria-label="Таблица тарифов в будние дни">
                <thead className="bg-zoo-primary-dark text-left text-white">
                  <tr>
                    <th className="px-4 py-3 font-medium"></th>
                    <th className="px-4 py-3 text-right font-medium">Взрослый билет</th>
                    <th className="px-4 py-3 text-right font-medium">Детский билет</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/20 bg-zoo-paper text-white">
                  {weekdayRows.map((row) => (
                    <tr key={row.label} className="transition-colors hover:bg-white/10">
                      <th scope="row" className="px-4 py-3 font-medium">{row.label}</th>
                      <td className="px-4 py-3 text-right">{row.adult_price}</td>
                      <td className="px-4 py-3 text-right">{row.child_price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="mb-5 text-xl font-semibold text-zoo-secondary">{content.weekendTitle}</h2>
            <p className="weekend-info-animated mb-5 text-center text-zoo-primary-dark">
              {content.weekendInfoText}
            </p>
            <div className="overflow-x-auto rounded-xl border border-zoo-primary/15 bg-zoo-paper/95 shadow-paper">
              <table className="min-w-full divide-y divide-gray-200 text-sm" aria-label="Таблица тарифов в выходные дни">
                <thead className="bg-zoo-primary-dark text-left text-white">
                  <tr>
                    <th className="px-4 py-3 font-medium"></th>
                    <th className="px-4 py-3 text-right font-medium">Взрослый билет</th>
                    <th className="px-4 py-3 text-right font-medium">Детский билет</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/20 bg-zoo-paper text-white">
                  {weekendRows.map((row) => (
                    <tr key={row.label} className="transition-colors hover:bg-white/10">
                      <th scope="row" className="px-4 py-3 font-medium">{row.label}</th>
                      <td className="px-4 py-3 text-right">{row.adult_price}</td>
                      <td className="px-4 py-3 text-right">{row.child_price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Prices;