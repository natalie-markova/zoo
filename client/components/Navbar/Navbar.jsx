import { NavLink, useNavigate } from "react-router-dom";
import { $api } from "../../utils/axios.instance";

const linkClass = "btn-nav no-underline";

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  function logoutHandler() {
    $api("/users/logout")
      .then((response) => {
        if (response.status === 200) {
          setUser(null);
          localStorage.removeItem("zoo-has-session");
          navigate("/login");
        }
      })
      .catch((err) => console.error(err));
  }

  return (
    <header className="w-full bg-zoo-primary text-white shadow">
      <div className="flex flex-wrap items-center gap-2 px-4 py-3">
        <h3 className="min-w-0 flex-1 text-lg font-semibold">
          Урюпинский Зоопарк
        </h3>
        {user ? (
          <div className="flex flex-wrap items-center gap-1">
            <NavLink className={linkClass} to="/">Главная</NavLink>
            <NavLink className={linkClass} to="/animals">Животные</NavLink>
            <NavLink className={linkClass} to="/prices">Тарифы</NavLink>
            {user.role === "admin" && (
              <NavLink className={linkClass} to="/admin/cms">CMS</NavLink>
            )}
            <button
              type="button"
              className={`${linkClass} border-0 bg-transparent [font-family:inherit]`}
              onClick={logoutHandler}
            >
              Выход
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1">
            <NavLink className={linkClass} to="/">Главная</NavLink>
            <NavLink className={linkClass} to="/animals">Животные</NavLink>
            <NavLink className={linkClass} to="/prices">Тарифы</NavLink>
            <NavLink className={linkClass} to="/registration">Регистрация</NavLink>
            <NavLink className={linkClass} to="/login">Войти на сайт</NavLink>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;