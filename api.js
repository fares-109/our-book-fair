/* AJAX: books arrive as XML, forms are sent as JSON */
async function loadBooks() {
  try {
    const response = await fetch("api/books.php");
    if (!response.ok) throw new Error(response.status);
    const xml = new DOMParser().parseFromString(await response.text(), "application/xml");
    const list = Array.from(xml.querySelectorAll("book")).map(function (node) {
      const get = function (tag) { return node.querySelector(tag).textContent; };
      return {
        id: Number(node.getAttribute("id")), title: get("title"), author: get("author"),
        category: get("category"), price: Number(get("price")), featured: get("featured") === "1"
      };
    });
    if (list.length) books = list;
  } catch (err) {
    console.warn("Server not available, using the local book list", err);
  }
}

/* returns the server's answer, or null after showing the error */
async function submitForm(form, url, data) {
  const button = form.querySelector('button[type="submit"]');
  const label = button.textContent;
  button.disabled = true;
  button.textContent = "Sending...";
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error);
    return result;
  } catch (err) {
    alert("Could not send: " + err.message);
    button.disabled = false;
    button.textContent = label;
    return null;
  }
}
