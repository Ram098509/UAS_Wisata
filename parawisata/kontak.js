const navLinks = document.querySelectorAll("nav ul li a");
const currentPage = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      ?.scrollIntoView({ behavior: "smooth" });
  });
});


const socialItems = document.querySelectorAll(".social-media ul li");
socialItems.forEach(item => {
  item.addEventListener("click", () => {
    alert("Terima kasih telah mengunjungi sosial media kami!");
  });
});


const contactItems = document.querySelectorAll(".contact ul li");
contactItems.forEach(item => {
  item.addEventListener("click", () => {
    alert("Silakan hubungi admin kami melalui kontak yang tersedia.");
  });
});


const mapIframe = document.querySelector(".map-container iframe");
if (mapIframe) {
  mapIframe.setAttribute("loading", "lazy");
}


const footer = document.querySelector(".main-footer");
const year = new Date().getFullYear();
footer.innerHTML += `<p style="text-align:center;margin-top:15px;">
© ${year} Lake Toba. All Rights Reserved.
</p>`;
