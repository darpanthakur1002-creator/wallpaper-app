console.log("Wallpaper App Ready");
const search = document.querySelector("#search");

search.addEventListener("keyup",()=>{
  let value = search.value.toLowerCase();
});
const topBtn =
document.getElementById("topBtn");

topBtn.addEventListener("click", () => {

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

});