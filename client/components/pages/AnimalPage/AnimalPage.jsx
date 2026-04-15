import { useState, useEffect } from "react";
import { $api } from "../../../utils/axios.instance";
import { Link, useParams } from "react-router-dom";

function Spinner() {
  return (
    <div
      className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-zoo-primary border-t-transparent"
      role="status"
      aria-label="Загрузка"
    />
  );
}

function AnimalPage() {
  const [animal, setAnimal] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  async function getAnimal() {
    try {
      const response = await $api.get(`/animals/${id}`);
      setAnimal(response.data);
    } catch (error) {
      console.log("Ошибка загрузки животного:", error);
    }
  }

  useEffect(() => {
    setTimeout(() => {
      getAnimal();
      setLoading(false);
    }, 1000);
  }, [id]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="my-8">
        <Link
          to="/animals"
          className="btn-secondary mb-6"
        >
          ← Назад к списку животных
        </Link>

        {loading ? (
          <div className="my-8 flex justify-center">
            <Spinner />
          </div>
        ) : animal ? (
          <div className="rounded-lg bg-zoo-paper p-8 text-white shadow-paper">
            <h1 className="mb-4 text-3xl font-semibold md:text-4xl">{animal.name}</h1>
            <p className="mb-4 text-[1.1rem] leading-relaxed text-white/95">{animal.description}</p>

            {animal.photo && animal.photo.length > 0 && (
              <div className="mt-8">
                <h2 className="mb-4 text-xl font-semibold">Фотографии:</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {animal.photo.map((photo, index) => (
                    <img
                      key={index}
                      src={photo}
                      alt={animal.name}
                      className="h-[300px] w-full rounded-md object-cover"
                    />
                  ))}
                </div>
              </div>
            )}

          </div>
        ) : (
          <p className="text-center text-xl font-medium">Животное не найдено</p>
                )}
      </div>
    </div>
  );
}

export default AnimalPage;