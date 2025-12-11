function DesplegableHeader() {
  const menuButton = document.querySelector("#menu-button");
  const navMenu = document.querySelector("#nav-menu");

  menuButton.addEventListener("click", function () {
    navMenu.classList.toggle("hidden");
  });
  console.log(menuButton);
}

export default DesplegableHeader;
