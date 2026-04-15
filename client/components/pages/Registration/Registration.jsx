import { $api, setAccessToken } from "../../../utils/axios.instance";
import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import StatusModal from "../../common/StatusModal/StatusModal";

function Registration() {
  const { setUser } = useOutletContext();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState("visitor");
  const [modalState, setModalState] = useState({
    open: false,
    title: "",
    message: "",
    type: "info",
  });

  function submitHeandler(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = {
      username: formData.get("login"),
      email: formData.get("email"),
      password: formData.get("password"),
      role: formData.get("role"),
      employeeCode: formData.get("employeeCode"),
    };
    $api
      .post("/users/registration", data)
      .then((response) => {
        if (response.status === 200) {
          setAccessToken(response.data.accessToken);
          setUser(response.data.user);
          localStorage.setItem("zoo-has-session", "1");
          setModalState({
            open: true,
            title: "Регистрация завершена",
            message: "Профиль создан, вы успешно вошли в систему.",
            type: "success",
          });
        }
      })
      .catch((error) => {
        const serverMessage = error.response?.data?.error;
        setModalState({
          open: true,
          title: "Ошибка регистрации",
          message:
            serverMessage || "Пользователь с такими данными уже зарегистрирован.",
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
          Регистрация
        </h1>
        <p className="mt-2 text-center text-sm text-white/80">Создайте аккаунт за минуту</p>
        <label className="mt-4 block text-sm font-medium text-white/90">
          Логин
          <input name="login" required className="input-field" />
        </label>
        <label className="mt-2 block text-sm font-medium text-white/90">
          Email
          <input type="email" name="email" required className="input-field" />
        </label>
        <label className="mt-2 block text-sm font-medium text-white/90">
          Пароль
          <input type="password" name="password" required className="input-field" />
        </label>
        <label className="mt-5 block text-sm font-medium text-white/90">
          Роль
          <select
            name="role"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            required
            className="input-field"
          >
            <option value="admin">Администратор</option>
            <option value="visitor">Посетитель</option>
          </select>
        </label>
        {selectedRole === "admin" && (
          <label className="mt-2 block text-sm font-medium text-white/90">
            Код сотрудника
            <input
              type="password"
              name="employeeCode"
              required
              className="input-field"
              placeholder="Введите код сотрудника"
            />
          </label>
        )}
        <button
          type="submit"
          className="btn-primary mt-6 w-full"
        >
          Зарегистрироваться
        </button>
      </form>
    </div>
  );
};

export default Registration;