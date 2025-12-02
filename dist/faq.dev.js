"use strict";

var faqs = document.querySelectorAll(".faq");
faqs.forEach(function (faq) {
  faq.addEventListener("click", function () {
    faq.classList.toggle("active");
    var content = faq.querySelector(".faq-content");

    if (faq.classList.contains("active")) {
      content.style.maxHeight = content.scrollHeight + "px";
    } else {
      content.style.maxHeight = 0;
    }
  });
});
//# sourceMappingURL=faq.dev.js.map
