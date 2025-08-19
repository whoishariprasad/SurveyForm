// script.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent page reload

    // Collect form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const age = document.getElementById("age").value.trim();
    const gender = document.querySelector("input[name='gender']:checked");
    const country = document.getElementById("country").value;
    const feedback = document.getElementById("feedback").value.trim();

    // Basic validation
    if (!name) {
      alert("Please enter your full name.");
      return;
    }
    if (!gender) {
      alert("Please select your gender.");
      return;
    }
    if (!country) {
      alert("Please select your country.");
      return;
    }

    // Create object with collected data
    const formData = {
      name,
      email,
      age,
      gender: gender ? gender.value : "",
      country,
      feedback
    };

    // Display collected data in console
    console.log("Form Data Submitted:", formData);

    // Show user confirmation
    alert( name + "," + " Your form is submitted. " + " Thank you for your feedback, "+"!");

    // Reset form
    form.reset();
  });
});
