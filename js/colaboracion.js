document.addEventListener("DOMContentLoaded", function () {
  const selector = document.getElementById("tipoColaboracion");
  const dineroFields = document.getElementById("dineroFields");
  const trabajoFields = document.getElementById("trabajoFields");
  const difusionFields = document.getElementById("difusionFields");

  if (!selector) return;

  function hideAllFields() {
    dineroFields.classList.add("hidden");
    trabajoFields.classList.add("hidden");
    difusionFields.classList.add("hidden");
  }

  function showRelevantFields() {
    const selectedOption = selector.value;

    hideAllFields();

    if (selectedOption === "dinero") {
      dineroFields.classList.remove("hidden");
    } else if (selectedOption === "trabajo") {
      trabajoFields.classList.remove("hidden");
    } else if (selectedOption === "difusion") {
      difusionFields.classList.remove("hidden");
    }
  }

  selector.addEventListener("change", showRelevantFields);

  hideAllFields();
});
