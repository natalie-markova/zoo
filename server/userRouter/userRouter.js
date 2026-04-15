const express = require("express");
const userRouter = express.Router();
const bcrypt = require("bcrypt");

const generateToken = require("../utils/generateToken");
const cookieConfig = require("../utils/cookie.config");

const { Users } = require("../db/models");

userRouter.get("/", (req, res) => {
    res.json({ message: "ok" })
});

userRouter.post("/registration", async (req, res) => {
    try {
        const { username, email, password, role, employeeCode } = req.body;
        if (!(username && email && password && role)) {
            res.status(400).json({ error: "Все поля обязательны для заполнения" });
            return;
        }
        let resolvedRole = "visitor";
        if (role === "admin") {
            const expectedCode = process.env.EMPLOYEE_ADMIN_CODE;
            if (!expectedCode) {
                return res.status(403).json({ error: "Регистрация администратора временно недоступна: код сотрудника не настроен" });
            }
            if (!employeeCode || employeeCode !== expectedCode) {
                return res.status(403).json({ error: "Неверный код сотрудника. Регистрация администратора запрещена" });
            }
            resolvedRole = "admin";
        }
        const saltRounds = 10
        const hashedPassword = await bcrypt.hash(password, saltRounds)
        const [user, isCreated] = await Users.findOrCreate({
            where: { username },
            defaults: {
                username, email, password: hashedPassword, role: resolvedRole
            }
        })
        if (!isCreated) {
            res.status(409).json({ error: "Пользователь с таким логином уже существует" })
            return;
        }
        const cleanUser = user.get()
        delete cleanUser.password
        delete cleanUser.createdAt
        delete cleanUser.updatedAt
        const { accessToken, refreshToken } = generateToken({ user: cleanUser })
        res
        .cookie("refreshToken", refreshToken, cookieConfig)
        .json({ accessToken, user: cleanUser })  
        return;
    } catch (error){
        console.log("ERROR: ", error.message);
        res.status(400).json({ error: "Ошибка регистрации. Проверьте введенные данные." })
    }   
});

userRouter.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await Users.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ error: "Пользователь не найден" });
        }

        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(403).json({ error: "Неверный пароль" });
        }

        const transferUser = user.get();
        delete transferUser.createdAt;
        delete transferUser.updatedAt;
        delete transferUser.password;
        delete transferUser.id;
        const { accessToken, refreshToken } = generateToken({ user: transferUser });
        res.cookie("refreshToken", refreshToken, cookieConfig);
        res.json({ message: "ok", accessToken, user: transferUser });

    } catch (error) {
        console.log("ERROR: ", error.message);
        res.status(400).json({ error: "Произошла ошибка авторизации" });
    }
});

userRouter.get("/logout", (req, res) => {
    res
        .clearCookie("refreshToken")
        .status(200)
        .end()

})

module.exports = userRouter;