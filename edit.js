document.getElementById("editForm").addEventListener("submit", function (e) {
  e.preventDefault();

  fetch("php/update.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ride_id: document.getElementById("edit_id").value,
      start_station: document.getElementById("edit_start").value,
      end_station: document.getElementById("edit_end").value,
      rider_type: document.getElementById("edit_type").value,
    }),
  })
    .then((res) => res.text())
    .then((msg) => (document.getElementById("editResponse").innerText = msg));
});
