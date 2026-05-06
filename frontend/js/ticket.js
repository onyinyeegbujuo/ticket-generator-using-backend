// get id from URL
const params = new URLSearchParams(window.location.search);
const ticketId = params.get("id");

// =========================
// 🔹 LOAD TICKET
// =========================
const loadTicket = async () => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/tickets/${ticketId}`
    );

    const result = await response.json();

    if (!response.ok) {
      alert(result.message);
      return;
    }

    const data = result.data.ticket;

    // =========================
    // 🔹 FILL THE UI
    // =========================

    // heading name
    document.querySelector(".main-heading span").textContent = data.name;

    // email
    document.querySelector(".ticket-email span").textContent = data.email;

    // user name
    document.querySelector(".user-info h3").textContent = data.name;

    // github (FIXED: don’t overwrite icon)
    document.querySelector(".github-name").innerHTML = `
      <span><img src="./assets/images/icon-github.svg" alt="" /></span>
      <span>@${data.github}</span>
    `;

    // avatar image
    document.querySelector(".user-image img").src =
      `http://localhost:5000/uploads/${data.avatar}`;

    // ticket number
    document.querySelector(".right p").textContent =
      `#${data.ticketId}`;

    // =========================
    // 🔹 ADD CURRENT DATE (NEW FIX)
    // =========================
    const dateEl = document.getElementById("eventDate");

    if (dateEl) {
      const now = new Date();

      const options = {
        year: "numeric",
        month: "short",
        day: "numeric",
      };

      const formattedDate = now.toLocaleDateString("en-US", options);

      dateEl.textContent = `${formattedDate} / Austin, TX`;
    }

  } catch (error) {
    console.log("Error loading ticket:", error);
  }
};

// run it
loadTicket();