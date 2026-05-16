function loadData() {
  fetch("php/view.php")
    .then((res) => res.json())
    .then((data) => {
      let rows = "";

      data.forEach((trip) => {
        rows += `
            <tr>
              <td>${trip.ride_id}</td>
              <td>${trip.start_station}</td>
              <td>${trip.end_station}</td>
              <td>${trip.rider_type}</td>
            </tr>
          `;
      });

      document.getElementById("tableBody").innerHTML = rows;
    })
    .catch((err) => {
      console.error("View error:", err);
    });
}
