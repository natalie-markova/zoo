import { Link } from "react-router-dom";

function AnimalCard({ el }) {
  return (
    <div className="max-w-[300px] overflow-hidden rounded-lg bg-zoo-paper text-white shadow-paper">
      <Link to={`/animals/${el.id}`} className="block no-underline text-inherit">
        <img
          src={el.photo[0]}
          alt={el.name}
          className="h-[200px] w-full object-cover"
          width="200"
          height="200"
        />
        <div className="px-4 py-3">
          <h3 className="text-lg font-semibold">{el.name}</h3>
        </div>
      </Link>
      <div className="flex justify-end px-2 pb-3">
        <Link
          to={`/animals/${el.id}`}
          className="btn-secondary border-zoo-primary-light px-3 py-1.5 text-zoo-primary-light hover:bg-white/10"
        >
          Подробнее
        </Link>
      </div>
    </div>
  );
}
export default AnimalCard