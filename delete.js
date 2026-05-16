document.getElementById("deleteForm").addEventListener("submit", function (e) {
  e.preventDefault();

  fetch("php/delete.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ride_id: document.getElementById("delete_id").value,
    }),
  })
    .then((res) => res.text())
    .then((msg) => (document.getElementById("deleteResponse").innerText = msg));
});
