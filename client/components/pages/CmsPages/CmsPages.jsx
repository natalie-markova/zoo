import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { $api } from "../../../utils/axios.instance";
import StatusModal from "../../common/StatusModal/StatusModal";

function CmsPages() {
  const { user } = useOutletContext();
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalState, setModalState] = useState({
    open: false,
    title: "",
    message: "",
    type: "info",
  });

  useEffect(() => {
    fetchPages();
  }, []);

  async function fetchPages() {
    try {
      const response = await $api.get("/cms/pages");
      setPages(response.data);
    } catch (error) {
      setModalState({
        open: true,
        title: "Ошибка загрузки",
        message: error.response?.data?.error || "Не удалось загрузить страницы CMS",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <div className="surface-card p-6">
          <h2 className="text-xl font-semibold">Доступ запрещен</h2>
          <p className="mt-2 text-white/85">
            Этот раздел доступен только администраторам.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <StatusModal
        open={modalState.open}
        title={modalState.title}
        message={modalState.message}
        type={modalState.type}
        onClose={() => setModalState((prev) => ({ ...prev, open: false }))}
      />

      <div className="surface-card p-8">
        <h1 className="text-3xl font-semibold">CMS: Управление контентом</h1>
        <p className="mt-2 text-white/85">
          Здесь администратор может редактировать контент подключенных страниц сайта.
        </p>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-zoo-primary/20 bg-white shadow-paper">
        <table className="min-w-full text-sm">
          <thead className="bg-zoo-primary text-left text-white">
            <tr>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Название</th>
              <th className="px-4 py-3">Статус</th>
              <th className="px-4 py-3 text-right">Действия</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {loading ? (
              <tr>
                <td colSpan={4} className="px-4 py-4 text-center">
                  Загрузка...
                </td>
              </tr>
            ) : (
              pages.map((page) => (
                <tr key={page.id}>
                  <td className="px-4 py-3">{page.slug}</td>
                  <td className="px-4 py-3">{page.title}</td>
                  <td className="px-4 py-3">
                    {page.is_published ? "Опубликовано" : "Черновик"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Link to={`/admin/cms/${page.id}`} className="btn-secondary px-3 py-1.5 text-xs">
                        Редактировать
                      </Link>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CmsPages;
