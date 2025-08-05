// Real-time validation
function validateInput(input, errorElement) {
  input.value = input.value.replace(/\D/g, '');

  if (input.value.length > 10) {
    input.value = input.value.slice(0, 10);
  }

  if (input.value.length < 10) {
    errorElement.textContent = "Must be exactly 10 digits.";
  } else {
    errorElement.textContent = "";
  }
}

const momInput = document.getElementById("momNumber");
const policeInput = document.getElementById("policeNumber");
const momError = document.getElementById("momError");
const policeError = document.getElementById("policeError");
const statusMsg = document.getElementById("status");

momInput.addEventListener("input", () => validateInput(momInput, momError));
policeInput.addEventListener("input", () => validateInput(policeInput, policeError));

// Save contact numbers
document.getElementById("saveContacts").addEventListener("click", () => {
  const mom = momInput.value.trim();
  const police = policeInput.value.trim();

  if (mom.length !== 10 || police.length !== 10) {
    statusMsg.textContent = "❌ Please enter valid 10-digit phone numbers.";
    statusMsg.style.color = "red";
    return;
  }

  localStorage.setItem("momNumber", mom);
  localStorage.setItem("policeNumber", police);
  statusMsg.textContent = "✅ Contacts saved successfully!";
  statusMsg.style.color = "green";
});

// Emergency button
document.getElementById("sosBtn").addEventListener("click", () => {
  const mom = localStorage.getItem("momNumber");
  const police = localStorage.getItem("policeNumber");

  if (!mom || !police) {
    alert("❗ Please save emergency contacts first.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    function (position) {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const message = `🚨 I am in trouble!\nMy location: https://maps.google.com/?q=${lat},${lon}`;

      const openWhatsApp = (number) => {
        const whatsappURL = `https://wa.me/91${number}?text=${encodeURIComponent(message)}`;
        window.open(whatsappURL, '_blank');
      };

      openWhatsApp(mom);
      openWhatsApp(police);
    },
    function () {
      alert("⚠️ Could not fetch location. Please allow GPS permission.");
    }
  );
});


