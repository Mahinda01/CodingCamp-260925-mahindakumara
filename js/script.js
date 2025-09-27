// Welcome text with JavaScript
document.addEventListener("DOMContentLoaded", () => {
  const welcomeText = document.getElementById("welcomeText");
  const userName = prompt("Masukkan nama kamu:");
  if (userName) {
    welcomeText.textContent = `Hi ${userName}, Welcome To Website`;
  }

  // Form Validation
  const form = document.getElementById("contactForm");
  const output = document.getElementById("output");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const dob = document.getElementById("dob").value;
    const gender = document.querySelector("input[name='gender']:checked")?.value;
    const message = document.getElementById("messageText").value;

    if (!name || !dob || !gender || !message) {
      alert("Harap isi semua field!");
      return;
    }

    output.innerHTML = `
      <p><strong>Current time:</strong> ${new Date().toString()}</p>
      <p><strong>Nama:</strong> ${name}</p>
      <p><strong>Tanggal Lahir:</strong> ${dob}</p>
      <p><strong>Jenis Kelamin:</strong> ${gender}</p>
      <p><strong>Pesan:</strong> ${message}</p>
    `;
  });
});
