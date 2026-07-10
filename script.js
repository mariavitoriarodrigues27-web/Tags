document.addEventListener("DOMContentLoaded", () => {
    
    // 1. MANIPULADOR DE TRANSMISSÃO DE ABAS
    const tabButtons = document.querySelectorAll(".tab-trigger");
    const viewports = document.querySelectorAll(".quantum-viewport");

    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            const targetID = button.getAttribute("data-tab");

            tabButtons.forEach(btn => btn.classList.remove("active"));
            viewports.forEach(vp => vp.classList.remove("active"));

            button.classList.add("active");
            document.getElementById(targetID).classList.add("active");
        });
    });

    // 2. DESCRIPTOGRAFIA 3D (GIRO DO CARTÃO)
    const capsules = document.querySelectorAll(".cyber-capsule");
    
    capsules.forEach(capsule => {
        capsule.addEventListener("click", () => {
            capsule.classList.toggle("flipped");
        });
    });
});