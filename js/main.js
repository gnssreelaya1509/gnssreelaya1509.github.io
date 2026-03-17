console.log("Welcome to Sreelaya's Portfolio!");
// Initialize EmailJS
(function () {
  emailjs.init(eolv06K1d8-Zmpou6); 
})();

// Form submission handler
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(service_15v1un6, template_ej0rmre, this)
      .then(function (response) {
        console.log("SUCCESS!", response.status, response.text);
        status.innerHTML = "Message sent successfully!";
        status.style.color = "green";
      })
      .catch(function (error) {
        console.error("FAILED...", error);
        status.innerHTML = "Failed to send message!";
        status.style.color = "red";
      });

    form.reset();
  });
});
