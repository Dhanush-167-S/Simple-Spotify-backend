require("dotenv").config();
const app = require("./src/app.js");
const connectDB = require("./src/db/db.js");
const PORT = process.env.PORT;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running at Port : ${PORT}`);
  });
});
