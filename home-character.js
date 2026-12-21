const characters = [
    "images/dojo_sq.jpg",
    "images/houseclub_sq.jpg",
    "images/kimurasyonika_sq.jpg",
    "images/tomi_sq.jpg",
    "images/mishin_sq.jpg",
    "images/janevo_sq.jpg",
    "images/danbo_sq.jpg",
    "images/kawakamidobutu_sq.jpg",
    "images/moyai_sq.jpg",
    "images/matunaka_sq.jpg",
    "images/gon_sq.jpg",
    "images/aioitaxi2_sq.jpg",
    "images/yamautikoumuten.jpg",
    "images/kathiboshi_sq.jpg",
    "images/kazusan_sq.jpg",
    "images/aihome_sq.jpg",
    "images/toriebisu.jpg",
    "images/hagumunoakari_clinic2_sq.jpg",
    "images/yoshida cl.jpg",
    "images/eikaiwa2.jpg",
    "images/crambox_sq.jpg"
];

const cloud = document.getElementById("character-cloud");

const positions = [
    { top: "5%", left: "3%" },
    { top: "12%", left: "22%" },
    { top: "4%", left: "43%" },
    { top: "8%", left: "72%" },
    { top: "25%", left: "88%" },
    { top: "48%", left: "3%" },
    { top: "68%", left: "16%" },
    { top: "75%", left: "38%" },
    { top: "70%", left: "72%" },
    { top: "45%", left: "83%" },
    { top: "30%", left: "12%" },
    { top: "25%", left: "72%" },
    { top: "55%", left: "28%" },
    { top: "58%", left: "62%" }
];

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

const selectedCharacters = shuffle([...characters]).slice(0, 10);
const selectedPositions = shuffle([...positions]).slice(0, 10);

selectedCharacters.forEach((src, index) => {
    const img = document.createElement("img");

    img.src = src;
    img.alt = "";

    img.className = "floating-character";

    img.onerror = () => {
        console.error("画像が見つかりません:", src);
    };

    const position = selectedPositions[index];

    img.style.top = position.top;
    img.style.left = position.left;

    const size = Math.floor(Math.random() * 100) + 120;
    img.style.width = size + "px";

    img.style.rotate = `${Math.floor(Math.random() * 30) - 15}deg`;

    img.style.animationDelay = Math.random() * 1.5 + "s";

    img.addEventListener("click", () => {
        window.location.href = "gallery.html";
    });

    img.style.cursor = "pointer";

    cloud.appendChild(img);
});
