document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.querySelector(".hamburger");
    const mobileMenu = document.querySelector(".mobile-menu");

    if (hamburger && mobileMenu) {
        hamburger.addEventListener("click", function () {
            mobileMenu.classList.toggle("active");

            const icon = hamburger.querySelector("i");

            if (mobileMenu.classList.contains("active")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
                hamburger.setAttribute("aria-label", "Fechar menu");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
                hamburger.setAttribute("aria-label", "Abrir menu");
            }
        });

        const mobileLinks = mobileMenu.querySelectorAll("a");

        mobileLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                mobileMenu.classList.remove("active");

                const icon = hamburger.querySelector("i");

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

                hamburger.setAttribute("aria-label", "Abrir menu");
            });
        });
    }
});

function enviarWhatsApp(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    const texto =
        "Olá, Pamela! Gostaria de entrar em contato.%0A%0A" +
        "*Nome:* " + encodeURIComponent(nome) + "%0A" +
        "*Telefone:* " + encodeURIComponent(telefone) + "%0A" +
        "*E-mail:* " + encodeURIComponent(email || "Não informado") + "%0A" +
        "*Mensagem:* " + encodeURIComponent(mensagem);

    const url = "https://wa.me/5519995304074?text=" + texto;

    window.open(url, "_blank", "noopener,noreferrer");
}