var prevScrollpos = window.pageYOffset;
window.addEventListener('scroll', function() {
  var currentScrollPos = window.pageYOffset;
  if (prevScrollpos > currentScrollPos) {
    document.getElementById("navbar").style.top = "0";
  } else {
    document.getElementById("navbar").style.top = "-200px";
  }
  prevScrollpos = currentScrollPos;
}, { passive: true });


var consultBtn = document.getElementById("consult-btn");
var smallScreen = window.matchMedia("(max-width: 991.98px)"); 
document.addEventListener('click', function(e) {
  if (!consultBtn.contains(e.target)) {
    consultBtn.classList.remove("expanded");
  } else if (smallScreen.matches && !consultBtn.classList.contains("expanded")) {
    e.preventDefault();
    consultBtn.classList.add("expanded");
  }
});
