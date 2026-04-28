const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach((collapsible) => {
  const context = collapsible.nextElementSibling;
  context.hidden = true;

  collapsible.addEventListener("click", () => {
    context.hidden = !context.hidden;
    collapsible.classList.toggle("active");
  });
});
