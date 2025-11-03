function sendMail() {
  const nameField = document.getElementById("name");
  const emailField = document.getElementById("email");
  const subjectField = document.getElementById("subject"); // only in admission form
  const messageField = document.getElementById("message");

  // Build parameter object — match variable names in your EmailJS templates
  let parms = {
    name: nameField ? nameField.value : "",
    email: emailField ? emailField.value : "",
    message: messageField ? messageField.value : "",
  };

  // Only include 'subject' if it's on the page (admission form)
  if (subjectField) {
    parms.subject = subjectField.value;
  }

  // Pick correct template based on which form exists
  let templateID;
  if (document.querySelector(".admission-form")) {
    templateID = "template_r80cv27"; // admission template
  } else {
    templateID = "template_ufwhxgd"; // contact template
  }

  // Send email
  emailjs
    .send("service_93okcbq", templateID, parms)
    .then(function () {
      alert("✅ Email Sent Successfully!");
      const form =
        document.querySelector(".admission-form") ||
        document.querySelector("form");
      if (form) form.reset();
    })
    .catch(function (error) {
      alert("❌ Failed to send. Please try again later.");
      console.error("EmailJS Error:", error);
    });
}