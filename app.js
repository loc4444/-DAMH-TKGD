document.addEventListener("DOMContentLoaded", () => {

    if (
        window.location.pathname.includes("index.html") ||
        window.location.pathname.endsWith("/")
    ) {

        setTimeout(() => {

            window.location.href = "login.html";

        }, 2500);

    }

});
setTimeout(function () {

    window.location.href = "login.html";

}, 3000);