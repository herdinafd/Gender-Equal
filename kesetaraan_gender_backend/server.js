require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const donationRoutes = require("./routes/donationRoutes");
const testimonialRoutes = require("./routes/testimonialRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const articleRoutes = require("./routes/articleRoutes");
const statisticsRoutes = require("./routes/statisticsRoutes");
const quizRoutes = require("./routes/quizRoutes");
const ctaRoutes = require("./routes/ctaRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const reportRoutes = require("./routes/reportRoutes");
const userRoutes = require("./routes/userRoutes");
const aboutRoutes = require("./routes/aboutRoutes");
const edukasiDetailRoutes = require("./routes/edukasiDetailRoutes");
const programRoutes = require("./routes/programRoutes");
const activityRoutes = require("./routes/activityRoutes");

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/article", articleRoutes);
app.use("/api/statistics", statisticsRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/cta", ctaRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/report", reportRoutes);
app.use("/api/user", userRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/edukasi-detail", edukasiDetailRoutes);
app.use("/api/program", programRoutes);
app.use("/api/activity", activityRoutes);


app.get("/", (req, res) => {
    res.send("API Kesetaraan Gender Running");
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});