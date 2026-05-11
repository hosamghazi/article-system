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
| Get Single Article
|--------------------------------------------------------------------------
*/

app.get("/articles/:id", async (req, res) => {

  try {

    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM articles WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false
      });
    }

    res.json(result.rows[0]);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false
    });

  }

});

/*
|--------------------------------------------------------------------------
| Update Article
|--------------------------------------------------------------------------
*/

app.put("/articles/:id", async (req, res) => {

  try {

    const { id } = req.params;
    const { title, category, content } = req.body;

    const result = await pool.query(
      `
      UPDATE articles
      SET title = $1,
          category = $2,
          content = $3
      WHERE id = $4
      RETURNING *
      `,
      [title, category, content, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false
      });
    }

    res.json({
      success: true,
      article: result.rows[0]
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
| Server
|--------------------------------------------------------------------------
*/

app.listen(3000, () => {

  console.log("Server running on port 3000");

});