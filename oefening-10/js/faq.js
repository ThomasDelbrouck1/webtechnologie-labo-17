const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach((collapsible) => {
  const context = collapsible.nextElementSibling;
  context.hidden = true;

  collapsible.addEventListener("click", () => {
    if (context.hidden) {
      context.hidden = false;
      collapsible.classList.add("active");
    } else {
      context.hidden = true;
      collapsible.classList.remove("active");
    }
  });
});
