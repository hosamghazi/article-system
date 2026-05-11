let editingArticleId = null;

function setEditingMode(article) {
  editingArticleId = article.id;

  document.getElementById("title").value = article.title ?? "";
  document.getElementById("category").value = article.category ?? "";
  document.getElementById("content").value = article.content ?? "";

  document.getElementById("formTitle").textContent = "تعديل مقال";
  document.getElementById("submitBtn").textContent = "تحديث المقال";
  document.getElementById("cancelEditBtn").style.display = "inline-block";
}

function cancelEdit() {
  editingArticleId = null;

  document.getElementById("title").value = "";
  document.getElementById("category").value = "";
  document.getElementById("content").value = "";

  document.getElementById("formTitle").textContent = "إضافة مقال";
  document.getElementById("submitBtn").textContent = "حفظ المقال";
  document.getElementById("cancelEditBtn").style.display = "none";
}

async function createArticle() {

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

    cancelEdit();

    loadArticles();

  }

}

async function updateArticle(id) {

  const title = document.getElementById("title").value;

  const category = document.getElementById("category").value;

  const content = document.getElementById("content").value;

  const response = await fetch(`/articles/${id}`, {

    method: "PUT",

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

  if (result?.success) {
    alert("تم تحديث المقال");
    cancelEdit();
    loadArticles();
  } else {
    alert("تعذر تحديث المقال");
  }

}

async function submitArticle() {
  if (editingArticleId) {
    return updateArticle(editingArticleId);
  }
  return createArticle();
}

async function editArticle(id) {

  const response = await fetch(`/articles/${id}`);
  const article = await response.json();

  if (article?.id) {
    setEditingMode(article);
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    alert("تعذر تحميل المقال");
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

        <button class="edit-btn" onclick="editArticle(${article.id})">تعديل</button>

      </div>

    `;

  });

}



loadArticles();