require('dotenv').config();
const express = require("express");
const serverConfig = require("./serverConfig");
const userRouter = require('./userRouter/userRouter');
const animalRouter = require('./userRouter/animalRouter');
const generateToken = require('./utils/generateToken');
const cookieConfig = require('./utils/cookie.config');
const verifyRefreshToken = require('./middleware/verifyRefreshToken');
const verifyAccessToken = require('./middleware/verifyAccessToken');
const priceRouter = require('./userRouter/priceRouter');
const cmsRouter = require('./userRouter/cmsRouter');

const app = express();

const PORT = process.env.PORT || 5001;

serverConfig(app);

app.get('/api/status', verifyAccessToken, (_, res) => {
    res.json({ message: 'ok', uptime: process.uptime() })
});

app.use("/api/users", userRouter);
app.use("/api/animals", animalRouter);
app.use("/api/prices", priceRouter);
app.use("/api/cms", cmsRouter);
app.get("/api/tokens/refresh", verifyRefreshToken, (req, res) => {
    const { accessToken, refreshToken } = generateToken({ user: res.locals.user })
    res
        .cookie("refreshToken", refreshToken, cookieConfig)
        .json({ accessToken, user: res.locals.user })
});

app.listen(PORT, () => {
    console.log("server started on port: ", PORT)
});
