const express = require("express");
const app = express();

app.use(express.json());

const authRoutes = require("./routes/auth.routes");
const activityRoutes = require("./routes/activity.routes");

app.use(authRoutes);
app.use(activityRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});