async function saveArticle() {

  const title = document.getElementById("title").value;

  const category = document.getElementById("category").value;

  const content = document.getElementById("content").value;



  const response = await fetch("/save-article", {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      title,
      category,
      content
    })

  });



  const result = await response.json();



  if (result.success) {

    alert("تم حفظ المقال");

    document.getElementById("title").value = "";

    document.getElementById("category").value = "";

    document.getElementById("content").value = "";

    loadArticles();

  }

}





async function loadArticles() {

  const response = await fetch("/articles");

  const articles = await response.json();

  const container = document.getElementById("articles");

  container.innerHTML = "";



  articles.forEach(article => {

    container.innerHTML += `

      <div class="article-card">

        <h3>${article.title}</h3>

        <small>${article.category}</small>

        <p>${article.content}</p>

      </div>

    `;

  });

}



loadArticles();