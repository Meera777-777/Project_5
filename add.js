document.getElementById("addForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const data = {
    ride_id: document.getElementById("ride_id").value,
    start_station: document.getElementById("start_station").value,
    end_station: document.getElementById("end_station").value,
    rider_type: document.getElementById("rider_type").value,
  };

  fetch("php/add.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
    .then(async (res) => {
      const text = await res.text();
      console.log("SERVER RESPONSE:", text);
      return text;
    })
    .then((msg) => {
      document.getElementById("response").innerText = msg;
    })
    .catch((err) => {
      console.error(err);
      document.getElementById("response").innerText = "Request failed";
    });
});
