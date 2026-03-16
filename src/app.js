const express = require("express");
const connectDB = require("./config/database");
const User = require("./models/user");
require("./config/database");
const app = express();

app.use(express.json());
app.post("/signup", async (req, res) => {
  console.log(req.body);
  console.log("-----");
  // const user = new User({
  //   firstName: "james",
  //   lastName: "bond",
  //   emailId: "test@test.com",
  //   password: "test123",
  // });
  // try {
  //   await user.save();
  //   res.send("User added successfully!");
  // } catch (err) {
  //   res.status(400).send("Error saving the user:" + err.message);
  // }
});
connectDB()
  .then(() => {
    console.log("connect success");
    app.listen(8080, () => {
      console.log("listen 8080 successful");
    });
  })
  .catch(() => {
    console.log("connect error");
  });
