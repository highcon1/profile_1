// Vanilla JS interactivity
(function () {
  function onReady(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  onReady(function () {
    var button = document.getElementById("view-projects");
    if (button) {
      button.addEventListener("click", function () {
        console.log("Navigating to projects...");
        // Simple demo: smooth scroll to About section
        var about = document.querySelector(".about");
        if (about && typeof about.scrollIntoView === "function") {
          about.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
  });
})();


