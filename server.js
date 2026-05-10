const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());

app.use(express.static(__dirname));

app.post("/save-article", (req, res) => {

  const newArticle = req.body;

  const articles = JSON.parse(
    fs.readFileSync("./data/articles.json")
  );

  articles.push(newArticle);

  fs.writeFileSync(
    "./data/articles.json",
    JSON.stringify(articles, null, 2)
  );

  res.json({
    success: true
  });

});

app.get("/articles", (req, res) => {

  const articles = JSON.parse(
    fs.readFileSync("./data/articles.json")
  );

  res.json(articles);

});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});