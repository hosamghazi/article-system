const express = require("express");

const pool = require("./db");

const app = express();

app.use(express.json());

app.use(express.static(__dirname));



/*
|--------------------------------------------------------------------------
| Save Article
|--------------------------------------------------------------------------
*/

app.post("/save-article", async (req, res) => {

  try {

    const { title, category, content } = req.body;

    await pool.query(

      `
      INSERT INTO articles
      (title, category, content)

      VALUES ($1, $2, $3)
      `,

      [title, category, content]

    );

    res.json({
      success: true
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false
    });

  }

});



/*
|--------------------------------------------------------------------------
| Get Articles
|--------------------------------------------------------------------------
*/

app.get("/articles", async (req, res) => {

  try {

    const result = await pool.query(
      "SELECT * FROM articles ORDER BY id DESC"
    );

    res.json(result.rows);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false
    });

  }

});



/*
|--------------------------------------------------------------------------
| Server
|--------------------------------------------------------------------------
*/

app.listen(3000, () => {

  console.log("Server running on port 3000");

});