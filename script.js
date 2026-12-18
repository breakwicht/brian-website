const btnAbout = document.getElementById("btn-about");
const aboutBox = document.getElementById("about");

btnAbout.addEventListener("click", () => {
  if (aboutBox.style.display === "none") {
    aboutBox.style.display = "block";
    btnAbout.textContent = "Tutup About Me";
  } else {
    aboutBox.style.display = "none";
    btnAbout.textContent = "About Me";
  }
});
const btnCopy = document.getElementById("btn-copy");
const emailText = document.getElementById("email-text");
const copyStatus = document.getElementById("copy-status");

if (btnCopy && emailText && copyStatus) {
  btnCopy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(emailText.textContent.trim());
      copyStatus.textContent = "Tersalin!";
    } catch {
      copyStatus.textContent = "Gagal nyalin (cek browser)";
    }

    setTimeout(() => {
      copyStatus.textContent = "";
    }, 1800);
  });
}
const btnTheme = document.getElementById("btn-theme");

if (btnTheme) {
  // Cek tema tersimpan pas halaman pertama dibuka
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    btnTheme.textContent = "Mode Gelap";
  }

  btnTheme.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    btnTheme.textContent = isLight ? "Mode Gelap" : "Mode Terang";

    // Simpan pilihan ke browser
    localStorage.setItem("theme", isLight ? "light" : "dark");
  });
}