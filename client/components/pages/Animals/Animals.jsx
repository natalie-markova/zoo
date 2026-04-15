import { useState, useEffect } from "react";
import { $api } from "../../../utils/axios.instance";
import AnimalCard from "../../AnimalCard/AnimalCard";

const defaultAnimalsContent = {
  pageTitle: "Животные зоопарка",
};

function Animals() {
  const [animals, setAnimals] = useState([]);
  const [content, setContent] = useState(defaultAnimalsContent);

  async function getAllAnimals() {
    try {
      const response = await $api.get("/animals");
      setAnimals(response.data);
    } catch {
      setAnimals([]);
    }
  }
  
  useEffect(() => {
    getAllAnimals();
    $api
      .get("/cms/public/animals")
      .then((response) => {
        if (response.data?.content) {
          setContent({ ...defaultAnimalsContent, ...response.data.content });
        }
      })
      .catch(() => {
        setContent(defaultAnimalsContent);
      });
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="my-8">
        <h1 className="mb-6 text-center text-3xl font-semibold md:text-4xl">
          {content.pageTitle}
        </h1>

        <div className="mt-8 flex flex-wrap justify-center gap-6">
          {animals.map((el) => (
            <AnimalCard key={el.id} el={el} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Animals;