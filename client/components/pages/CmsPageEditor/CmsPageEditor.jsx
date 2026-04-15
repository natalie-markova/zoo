import { useEffect, useState } from "react";
import { Link, useNavigate, useOutletContext, useParams } from "react-router-dom";
import { $api } from "../../../utils/axios.instance";
import StatusModal from "../../common/StatusModal/StatusModal";

const defaultContent = {
  heroTitle: "",
  heroText: "",
  heroImage: "",
  animalsCtaText: "Животные зоопарка",
  pricesCtaText: "Тарифы зоопарка",
};

const defaultPricesContent = {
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
};

function CmsPageEditor() {
  const { user } = useOutletContext();
  const navigate = useNavigate();
  const { id } = useParams();
  const [pageForm, setPageForm] = useState(null);
  const [contentJson, setContentJson] = useState("{}");
  const [animalRows, setAnimalRows] = useState([]);
  const [editingAnimalId, setEditingAnimalId] = useState(null);
  const [editingAnimalForm, setEditingAnimalForm] = useState({
    name: "",
    description: "",
    photo: "",
  });
  const [newAnimalForm, setNewAnimalForm] = useState({
    name: "",
    description: "",
    photo: "",
  });
  const [modalState, setModalState] = useState({
    open: false,
    title: "",
    message: "",
    type: "info",
  });

  useEffect(() => {
    $api
      .get(`/cms/pages/${id}`)
      .then((response) => {
        const extraDefaults =
          response.data.slug === "prices"
            ? defaultPricesContent
            : response.data.slug === "home"
              ? defaultContent
              : {};
        const mergedPage = {
          ...response.data,
          content: { ...extraDefaults, ...(response.data.content || {}) },
        };
        setPageForm(mergedPage);
        setContentJson(JSON.stringify(mergedPage.content || {}, null, 2));
        if (mergedPage.slug === "animals") {
          $api
            .get("/animals")
            .then((animalsResponse) => setAnimalRows(animalsResponse.data))
            .catch(() => setAnimalRows([]));
        }
      })
      .catch((error) => {
        setModalState({
          open: true,
          title: "Ошибка загрузки",
          message: error.response?.data?.error || "Не удалось загрузить страницу",
          type: "error",
        });
      });
  }, [id]);

  function updateField(field, value) {
    setPageForm((prev) => ({ ...prev, [field]: value }));
  }

  function updateContent(field, value) {
    setPageForm((prev) => {
      const nextContent = {
        ...prev.content,
        [field]: value,
      };
      setContentJson(JSON.stringify(nextContent, null, 2));
      return {
        ...prev,
        content: nextContent,
      };
    });
  }

  function saveHandler(event) {
    event.preventDefault();
    let parsedContent = pageForm.content;
    try {
      parsedContent = JSON.parse(contentJson);
    } catch {
      setModalState({
        open: true,
        title: "Ошибка формата",
        message: "Поле JSON содержит некорректный формат.",
        type: "error",
      });
      return;
    }
    $api
      .put(`/cms/pages/${id}`, {
        title: pageForm.title,
        is_published: pageForm.is_published,
        content: parsedContent,
      })
      .then(() => {
        setModalState({
          open: true,
          title: "Сохранено",
          message: "Изменения CMS-страницы успешно сохранены.",
          type: "success",
        });
      })
      .catch((error) => {
        setModalState({
          open: true,
          title: "Ошибка сохранения",
          message: error.response?.data?.error || "Не удалось сохранить страницу",
          type: "error",
        });
      });
  }

  function deleteAnimalHandler(animalId) {
    $api
      .delete(`/animals/${animalId}`)
      .then(() => {
        setAnimalRows((prev) => prev.filter((animal) => animal.id !== animalId));
      })
      .catch((error) => {
        setModalState({
          open: true,
          title: "Ошибка удаления",
          message: error.response?.data?.error || "Не удалось удалить животное",
          type: "error",
        });
      });
  }

  function updateNewAnimalField(field, value) {
    setNewAnimalForm((prev) => ({ ...prev, [field]: value }));
  }

  function startEditAnimal(animal) {
    setEditingAnimalId(animal.id);
    setEditingAnimalForm({
      name: animal.name || "",
      description: animal.description || "",
      photo: Array.isArray(animal.photo) ? animal.photo.join(", ") : "",
    });
  }

  function cancelEditAnimal() {
    setEditingAnimalId(null);
    setEditingAnimalForm({ name: "", description: "", photo: "" });
  }

  function updateEditingAnimalField(field, value) {
    setEditingAnimalForm((prev) => ({ ...prev, [field]: value }));
  }

  function saveAnimalEditHandler() {
    const trimmedName = editingAnimalForm.name.trim();
    const trimmedDescription = editingAnimalForm.description.trim();
    if (!trimmedName || !trimmedDescription || !editingAnimalId) {
      setModalState({
        open: true,
        title: "Заполните поля",
        message: "Укажите название и описание животного.",
        type: "error",
      });
      return;
    }

    const photoArray = editingAnimalForm.photo
      .split(",")
      .map((url) => url.trim())
      .filter((url) => url.length > 0);

    $api
      .put(`/animals/${editingAnimalId}`, {
        name: trimmedName,
        description: trimmedDescription,
        photo: photoArray,
      })
      .then((response) => {
        setAnimalRows((prev) =>
          prev.map((animal) => (animal.id === editingAnimalId ? response.data : animal))
        );
        cancelEditAnimal();
        setModalState({
          open: true,
          title: "Животное обновлено",
          message: "Данные животного успешно сохранены.",
          type: "success",
        });
      })
      .catch((error) => {
        setModalState({
          open: true,
          title: "Ошибка сохранения",
          message: error.response?.data?.error || "Не удалось сохранить животное",
          type: "error",
        });
      });
  }

  function addAnimalHandler() {
    const trimmedName = newAnimalForm.name.trim();
    const trimmedDescription = newAnimalForm.description.trim();
    if (!trimmedName || !trimmedDescription) {
      setModalState({
        open: true,
        title: "Заполните поля",
        message: "Укажите название и описание животного.",
        type: "error",
      });
      return;
    }

    const photoArray = newAnimalForm.photo
      .split(",")
      .map((url) => url.trim())
      .filter((url) => url.length > 0);

    $api
      .post("/animals/create", {
        name: trimmedName,
        description: trimmedDescription,
        photo: photoArray,
      })
      .then((response) => {
        setAnimalRows((prev) => [response.data, ...prev]);
        setNewAnimalForm({ name: "", description: "", photo: "" });
        setModalState({
          open: true,
          title: "Животное добавлено",
          message: "Новое животное успешно добавлено в список.",
          type: "success",
        });
      })
      .catch((error) => {
        setModalState({
          open: true,
          title: "Ошибка добавления",
          message: error.response?.data?.error || "Не удалось добавить животное",
          type: "error",
        });
      });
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

  if (!pageForm) {
    return <div className="px-4 py-8 text-center">Загрузка...</div>;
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

      <div className="mb-4">
        <button type="button" className="btn-secondary" onClick={() => navigate("/admin/cms")}>
          ← Назад к списку страниц
        </button>
      </div>

      <form onSubmit={saveHandler} className="surface-card p-8">
        <h1 className="text-3xl font-semibold">Редактор CMS-страницы</h1>
        <p className="mt-2 text-white/85">
          Изменяйте контент без правки кода. Текущая страница:{" "}
          <span className="font-semibold">{pageForm.title}</span>
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="block text-sm font-medium text-white/90">
            Slug
            <input
              className="input-field"
              value={pageForm.slug}
              disabled
            />
          </label>
          <label className="block text-sm font-medium text-white/90">
            Название
            <input
              className="input-field"
              value={pageForm.title}
              onChange={(e) => updateField("title", e.target.value)}
              required
            />
          </label>
        </div>

        <label className="mt-4 flex items-center gap-2 text-sm text-white/90">
          <input
            type="checkbox"
            checked={Boolean(pageForm.is_published)}
            onChange={(e) => updateField("is_published", e.target.checked)}
            className="h-4 w-4 rounded border-white/50 text-zoo-primary focus:ring-zoo-primary-light"
          />
          Опубликовано
        </label>

        {pageForm.slug === "home" && (
          <div className="mt-8 rounded-xl bg-white/10 p-5">
            <h2 className="text-xl font-semibold">Контент главной страницы</h2>
            <label className="mt-4 block text-sm font-medium text-white/90">
              Заголовок
              <input
                className="input-field"
                value={pageForm.content.heroTitle || ""}
                onChange={(e) => updateContent("heroTitle", e.target.value)}
              />
            </label>
            <label className="mt-3 block text-sm font-medium text-white/90">
              Описание
              <textarea
                className="input-field"
                rows={3}
                value={pageForm.content.heroText || ""}
                onChange={(e) => updateContent("heroText", e.target.value)}
              />
            </label>
            <label className="mt-3 block text-sm font-medium text-white/90">
              URL картинки
              <input
                className="input-field"
                value={pageForm.content.heroImage || ""}
                onChange={(e) => updateContent("heroImage", e.target.value)}
              />
            </label>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <label className="block text-sm font-medium text-white/90">
                Текст кнопки животных
                <input
                  className="input-field"
                  value={pageForm.content.animalsCtaText || ""}
                  onChange={(e) => updateContent("animalsCtaText", e.target.value)}
                />
              </label>
              <label className="block text-sm font-medium text-white/90">
                Текст кнопки тарифов
                <input
                  className="input-field"
                  value={pageForm.content.pricesCtaText || ""}
                  onChange={(e) => updateContent("pricesCtaText", e.target.value)}
                />
              </label>
            </div>
          </div>
        )}

        {pageForm.slug === "animals" && (
          <div className="mt-8 rounded-xl bg-white/10 p-5">
            <h2 className="text-xl font-semibold">Контент страницы животных</h2>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <label className="block text-sm font-medium text-white/90">
                Заголовок страницы
                <input
                  className="input-field"
                  value={pageForm.content.pageTitle || ""}
                  onChange={(e) => updateContent("pageTitle", e.target.value)}
                />
              </label>
            </div>

            <div className="mt-6 rounded-lg bg-black/10 p-4">
              <h3 className="text-lg font-semibold">Добавить животное</h3>
              <div className="mt-3 grid gap-3">
                <label className="block text-sm font-medium text-white/90">
                  Название
                  <input
                    className="input-field"
                    value={newAnimalForm.name}
                    onChange={(e) => updateNewAnimalField("name", e.target.value)}
                    required
                  />
                </label>
                <label className="block text-sm font-medium text-white/90">
                  Описание
                  <textarea
                    className="input-field"
                    rows={3}
                    value={newAnimalForm.description}
                    onChange={(e) => updateNewAnimalField("description", e.target.value)}
                    required
                  />
                </label>
                <label className="block text-sm font-medium text-white/90">
                  Ссылки на фото (через запятую)
                  <input
                    className="input-field"
                    placeholder="url1, url2, url3"
                    value={newAnimalForm.photo}
                    onChange={(e) => updateNewAnimalField("photo", e.target.value)}
                  />
                </label>
                <button
                  type="button"
                  onClick={addAnimalHandler}
                  className="btn-primary w-full md:w-fit"
                >
                  Добавить животное
                </button>
              </div>
            </div>

            <div className="mt-6 rounded-lg bg-black/10 p-4">
              <h3 className="text-lg font-semibold">Управление животными</h3>
              {animalRows.length === 0 ? (
                <p className="mt-2 text-sm text-white/80">Животные не найдены.</p>
              ) : (
                <div className="mt-3 space-y-2">
                  {animalRows.map((animal) => (
                    <div
                      key={animal.id}
                      className="rounded-md bg-white/10 px-3 py-2"
                    >
                      {editingAnimalId === animal.id ? (
                        <div className="grid gap-3">
                          <input
                            className="input-field"
                            value={editingAnimalForm.name}
                            onChange={(e) => updateEditingAnimalField("name", e.target.value)}
                            placeholder="Название"
                          />
                          <textarea
                            className="input-field"
                            rows={3}
                            value={editingAnimalForm.description}
                            onChange={(e) => updateEditingAnimalField("description", e.target.value)}
                            placeholder="Описание"
                          />
                          <input
                            className="input-field"
                            value={editingAnimalForm.photo}
                            onChange={(e) => updateEditingAnimalField("photo", e.target.value)}
                            placeholder="url1, url2, url3"
                          />
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={saveAnimalEditHandler}
                              className="btn-primary px-3 py-1 text-xs"
                            >
                              Сохранить
                            </button>
                            <button
                              type="button"
                              onClick={cancelEditAnimal}
                              className="btn-secondary px-3 py-1 text-xs"
                            >
                              Отмена
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm text-white">{animal.name}</span>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => startEditAnimal(animal)}
                              className="btn-secondary px-3 py-1 text-xs"
                            >
                              Редактировать
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteAnimalHandler(animal.id)}
                              className="btn-danger px-3 py-1 text-xs"
                            >
                              Удалить
                            </button>
                          </div>
                        </div>
                      )}
                      {editingAnimalId === animal.id ? null : (
                        <p className="mt-2 text-xs text-white/70">{animal.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {pageForm.slug === "prices" && (
          <div className="mt-8 rounded-xl bg-white/10 p-5">
            <h2 className="text-xl font-semibold">Контент страницы тарифов</h2>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <label className="block text-sm font-medium text-white/90">
                Заголовок страницы
                <input
                  className="input-field"
                  value={pageForm.content.pageTitle || ""}
                  onChange={(e) => updateContent("pageTitle", e.target.value)}
                />
              </label>
              <label className="block text-sm font-medium text-white/90">
                Заголовок будних
                <input
                  className="input-field"
                  value={pageForm.content.weekdayTitle || ""}
                  onChange={(e) => updateContent("weekdayTitle", e.target.value)}
                />
              </label>
              <label className="block text-sm font-medium text-white/90">
                Заголовок выходных
                <input
                  className="input-field"
                  value={pageForm.content.weekendTitle || ""}
                  onChange={(e) => updateContent("weekendTitle", e.target.value)}
                />
              </label>
              <label className="block text-sm font-medium text-white/90">
                Информационный текст
                <input
                  className="input-field"
                  value={pageForm.content.weekendInfoText || ""}
                  onChange={(e) => updateContent("weekendInfoText", e.target.value)}
                />
              </label>
            </div>

            <div className="mt-5 rounded-lg bg-black/10 p-4">
              <h3 className="text-lg font-semibold">Будние: значения таблицы</h3>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                <label className="block text-sm font-medium text-white/90">
                  Пн-Пт взрослый
                  <input
                    className="input-field"
                    value={pageForm.content.weekdayWorkAdult || ""}
                    onChange={(e) => updateContent("weekdayWorkAdult", e.target.value)}
                  />
                </label>
                <label className="block text-sm font-medium text-white/90">
                  Пн-Пт детский
                  <input
                    className="input-field"
                    value={pageForm.content.weekdayWorkChild || ""}
                    onChange={(e) => updateContent("weekdayWorkChild", e.target.value)}
                  />
                </label>
                <label className="block text-sm font-medium text-white/90">
                  Годовой взрослый
                  <input
                    className="input-field"
                    value={pageForm.content.weekdayYearAdult || ""}
                    onChange={(e) => updateContent("weekdayYearAdult", e.target.value)}
                  />
                </label>
                <label className="block text-sm font-medium text-white/90">
                  Годовой детский
                  <input
                    className="input-field"
                    value={pageForm.content.weekdayYearChild || ""}
                    onChange={(e) => updateContent("weekdayYearChild", e.target.value)}
                  />
                </label>
                <label className="block text-sm font-medium text-white/90">
                  Семейный взрослый
                  <input
                    className="input-field"
                    value={pageForm.content.weekdayFamilyAdult || ""}
                    onChange={(e) => updateContent("weekdayFamilyAdult", e.target.value)}
                  />
                </label>
                <label className="block text-sm font-medium text-white/90">
                  Семейный детский
                  <input
                    className="input-field"
                    value={pageForm.content.weekdayFamilyChild || ""}
                    onChange={(e) => updateContent("weekdayFamilyChild", e.target.value)}
                  />
                </label>
                <label className="block text-sm font-medium text-white/90">
                  Экскурсионный взрослый
                  <input
                    className="input-field"
                    value={pageForm.content.weekdayTourAdult || ""}
                    onChange={(e) => updateContent("weekdayTourAdult", e.target.value)}
                  />
                </label>
                <label className="block text-sm font-medium text-white/90">
                  Экскурсионный детский
                  <input
                    className="input-field"
                    value={pageForm.content.weekdayTourChild || ""}
                    onChange={(e) => updateContent("weekdayTourChild", e.target.value)}
                  />
                </label>
              </div>
            </div>

            <div className="mt-5 rounded-lg bg-black/10 p-4">
              <h3 className="text-lg font-semibold">Выходные: значения таблицы</h3>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                <label className="block text-sm font-medium text-white/90">
                  Сб-Вс взрослый
                  <input
                    className="input-field"
                    value={pageForm.content.weekendRegularAdult || ""}
                    onChange={(e) => updateContent("weekendRegularAdult", e.target.value)}
                  />
                </label>
                <label className="block text-sm font-medium text-white/90">
                  Сб-Вс детский
                  <input
                    className="input-field"
                    value={pageForm.content.weekendRegularChild || ""}
                    onChange={(e) => updateContent("weekendRegularChild", e.target.value)}
                  />
                </label>
                <label className="block text-sm font-medium text-white/90">
                  Семейный взрослый
                  <input
                    className="input-field"
                    value={pageForm.content.weekendFamilyAdult || ""}
                    onChange={(e) => updateContent("weekendFamilyAdult", e.target.value)}
                  />
                </label>
                <label className="block text-sm font-medium text-white/90">
                  Семейный детский
                  <input
                    className="input-field"
                    value={pageForm.content.weekendFamilyChild || ""}
                    onChange={(e) => updateContent("weekendFamilyChild", e.target.value)}
                  />
                </label>
              </div>
            </div>

          </div>
        )}

        <div className="mt-8 rounded-xl bg-white/10 p-5">
          <h2 className="text-xl font-semibold">JSON-контент страницы</h2>
          <p className="mt-1 text-sm text-white/80">
            Можно редактировать все страницы: любые поля контента сохраняются в JSON.
          </p>
          <textarea
            className="input-field min-h-[220px] font-mono text-sm"
            value={contentJson}
            onChange={(e) => setContentJson(e.target.value)}
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="submit" className="btn-primary">
            Сохранить изменения
          </button>
          {pageForm.slug === "home" && (
            <Link to="/" className="btn-secondary">
              Открыть главную
            </Link>
          )}
          {pageForm.slug === "prices" && (
            <Link to="/prices" className="btn-secondary">
              Открыть тарифы
            </Link>
          )}
        </div>
      </form>
    </div>
  );
}

export default CmsPageEditor;
