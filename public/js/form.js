document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData.entries());
  const responseBox = document.getElementById("response");

  responseBox.innerHTML = "<p class='info'>Sending...</p>";

  try {
    const res = await fetch("/submit-form", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (result.success) {
      responseBox.innerHTML = "<p class='success'>Message sent successfully!</p>";
      e.target.reset();
    } else {
      responseBox.innerHTML = `<p class='error'>${result.error || "Something went wrong"}</p>`;
    }
  } catch (err) {
    responseBox.innerHTML = "<p class='error'>Server Error. Please try again.</p>";
  }
});
