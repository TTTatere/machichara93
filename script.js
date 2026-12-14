
document.addEventListener("DOMContentLoaded", () => {
    const gallery = document.getElementById("gallery");
    const filterButtons = document.querySelectorAll(".filter-button");

    const modal = document.getElementById("modal");
    const modalImg = document.getElementById("modalImg");
    const modalImg2 = document.getElementById("modalImg2");
    const mapContainer = document.getElementById("mapContainer");
    const googleMap = document.getElementById("googleMap");
    const modalClose = document.getElementById("modalClose");

    // 追加：コメントとURL
    const modalComment = document.getElementById("modalComment");
    const modalUrl = document.getElementById("modalUrl");

    if (!gallery || !modal || !modalImg || !modalImg2 ||
        !mapContainer || !googleMap || !modalClose ||
        !modalComment || !modalUrl) {
        console.error("必要なHTML要素が見つかりません");
        return;
    }

    const cards = Array.from(gallery.querySelectorAll(".card"));
    const regionSections = Array.from(gallery.querySelectorAll(".region-section"));

    function changeFilter(filter) {
        filterButtons.forEach(button => {
            button.classList.toggle("active", button.dataset.filter === filter);
        });

        cards.forEach(card => {
            const shouldShow =
                filter === "all" || card.classList.contains(filter);

            card.classList.toggle("hide", !shouldShow);
        });

        regionSections.forEach(section => {
            const visibleCards = Array.from(
                section.querySelectorAll(".card")
            ).filter(card => !card.classList.contains("hide"));

            section.classList.toggle(
                "section-hidden",
                visibleCards.length === 0
            );
        });
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            changeFilter(button.dataset.filter);
        });
    });

    window.filterGallery = changeFilter;

    function isValidImage(img) {
        const src = img.getAttribute("src");

        return Boolean(
            src &&
            src.trim() !== "" &&
            !src.endsWith("/.jpg") &&
            !src.endsWith("/.png")
        );
    }

    function openModal(img) {
        modalImg.src = img.src;
        modalImg.alt = img.alt || "選択した店舗の画像";
        modalImg.style.display = "block";

        // 2枚目の画像
        const secondImage = img.dataset.secondImage;

        modalImg2.onerror = null;
        modalImg2.removeAttribute("src");
        modalImg2.style.display = "none";

        if (secondImage && secondImage.trim() !== "") {
            modalImg2.onerror = () => {
                modalImg2.removeAttribute("src");
                modalImg2.alt = "";
                modalImg2.style.display = "none";
            };

            modalImg2.src = secondImage;
            modalImg2.alt = (img.alt || "店舗") + "の別画像";
            modalImg2.style.display = "block";
        }

        // 追加：一言コメント
        const comment = img.dataset.comment || "";

        modalComment.textContent = comment;
        modalComment.style.display = comment ? "block" : "none";

        // 追加：ホームページURL
        const url = img.dataset.url || "";

        if (url) {
            modalUrl.href = url;
            modalUrl.style.display = "inline-block";
        } else {
            modalUrl.removeAttribute("href");
            modalUrl.style.display = "none";
        }

        // Googleマップ
        const lat = img.dataset.lat;
        const lng = img.dataset.lng;

        if (
            lat && lng &&
            lat.trim() !== "" &&
            lng.trim() !== "" &&
            Number.isFinite(Number(lat)) &&
            Number.isFinite(Number(lng))
        ) {
            googleMap.src =
                `https://maps.google.com/maps?q=${encodeURIComponent(lat + "," + lng)}&z=16&output=embed`;

            mapContainer.style.display = "block";
        } else {
            googleMap.removeAttribute("src");
            mapContainer.style.display = "none";
        }

        modal.classList.add("show");
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        modal.classList.remove("show");
        document.body.style.overflow = "";

        modalImg.removeAttribute("src");
        modalImg.alt = "";

        modalImg2.removeAttribute("src");
        modalImg2.alt = "";
        modalImg2.style.display = "none";
        modalImg2.onerror = null;

        // 追加：コメントとURLをリセット
        modalComment.textContent = "";
        modalComment.style.display = "none";

        modalUrl.removeAttribute("href");
        modalUrl.style.display = "none";

        googleMap.removeAttribute("src");
        mapContainer.style.display = "none";
    }

    gallery.addEventListener("click", event => {
        const img = event.target.closest(".card img");

        if (!img || !isValidImage(img)) return;

        const clickedCard = img.closest(".card");

        if (!clickedCard || clickedCard.classList.contains("hide")) return;

        openModal(img);
    });

    modalClose.addEventListener("click", event => {
        event.stopPropagation();
        closeModal();
    });

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && modal.classList.contains("show")) {
            closeModal();
        }
    });

    changeFilter("all");
});
