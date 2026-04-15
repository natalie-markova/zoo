import { $api, setAccessToken } from "../../../utils/axios.instance";
import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import StatusModal from "../../common/StatusModal/StatusModal";

function Login() {
  const { setUser } = useOutletContext();
  const navigate = useNavigate();
  const [rememberMe, setRememberMe] = useState(false);
  const [modalState, setModalState] = useState({
    open: false,
    title: "",
    message: "",
    type: "info",
  });
  const [savedEmail, setSavedEmail] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem("zoo-remember");
    if (!raw) {
      return;
    }
    try {
      const saved = JSON.parse(raw);
      setSavedEmail(saved.email || "");
      setRememberMe(Boolean(saved.email));
    } catch {
      localStorage.removeItem("zoo-remember");
    }
  }, []);

  function submitHeandler(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = {
      email: formData.get("email"),
      password: formData.get("password"),
    };
    $api
      .post("/users/login", data)
      .then((response) => {
        if (rememberMe) {
          localStorage.setItem("zoo-remember", JSON.stringify({ email: data.email }));
        } else {
          localStorage.removeItem("zoo-remember");
        }
        setAccessToken(response.data.accessToken);
        setUser(response.data.user);
        localStorage.setItem("zoo-has-session", "1");
        setModalState({
          open: true,
          title: "Успешный вход",
          message: "Авторизация прошла успешно.",
          type: "success",
        });
      })
      .catch((error) => {
        const message =
          error.response?.data?.error || "Ошибка авторизации. Проверьте логин и пароль.";
        setModalState({
          open: true,
          title: "Ошибка входа",
          message,
          type: "error",
        });
      });
  }

  return (
    <div className="mx-auto mt-10 max-w-sm px-4">
      <StatusModal
        open={modalState.open}
        title={modalState.title}
        message={modalState.message}
        type={modalState.type}
        onClose={() => {
          setModalState((prev) => ({ ...prev, open: false }));
          if (modalState.type !== "error") {
            navigate("/");
          }
        }}
      />
      <form
        onSubmit={submitHeandler}
        className="surface-card p-8 backdrop-blur-sm"
      >
        <h1 className="bg-gradient-to-r from-white to-zoo-primary-light bg-clip-text text-center text-3xl font-semibold text-transparent">
          Вход
        </h1>
        <p className="mt-2 text-center text-sm text-white/80">Рады видеть вас снова в зоопарке</p>
        <label className="mt-4 block text-sm font-medium text-white/90">
          Email
          <input
            type="email"
            name="email"
            required
            className="input-field"
            defaultValue={savedEmail}
          />
        </label>
        <label className="mt-2 block text-sm font-medium text-white/90">
          Пароль
          <input
            type="password"
            name="password"
            required
            className="input-field"
          />
        </label>
        <label className="mt-3 flex items-center gap-2 text-sm text-white/90">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="h-4 w-4 rounded border-white/50 text-zoo-primary focus:ring-zoo-primary-light"
          />
          Запомнить меня
        </label>
        <button
          type="submit"
          className="btn-primary mt-6 w-full"
        >
          Войти
        </button>
      </form>
    </div>
  );
}

export default Login;