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
  }

}