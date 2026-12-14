(() => {
    const gallery = document.querySelector("#projetos");
    const cards = [...gallery.querySelectorAll(".project-card")];
    const filters = gallery.querySelectorAll("[data-filter]");
    const more = gallery.querySelector(".project-more");
    const count = gallery.querySelector(".project-count");
    const initialSize = 6;
    let category = "Todos";
    let expanded = false;

    function render() {
        let total = 0;
        const limit = category === "Todos" && !expanded ? initialSize : Infinity;
        for (const card of cards) {
            const matches = category === "Todos" || card.dataset.category === category;
            if (matches) total++;
            card.hidden = !matches || total > limit;
        }
        count.textContent = total > limit ? `${limit} de ${total} sites` : `${total} sites`;
        more.hidden = category !== "Todos" || total <= initialSize;
        more.setAttribute("aria-expanded", String(expanded));
        more.textContent = expanded ? "Mostrar menos ↑" : `Ver todos os ${total} sites ↓`;
    }

    for (const filter of filters) {
        filter.addEventListener("click", () => {
            category = filter.dataset.filter;
            expanded = false;
            for (const option of filters) {
                option.setAttribute("aria-pressed", String(option === filter));
            }
            render();
        });
    }

    more.addEventListener("click", () => {
        expanded = !expanded;
        render();
        if (expanded) {
            cards[initialSize].focus({ preventScroll: true });
            cards[initialSize].scrollIntoView({ block: "nearest" });
        } else {
            gallery.scrollIntoView();
            filters[0].focus({ preventScroll: true });
        }
    });

    gallery.querySelector(".project-toolbar").hidden = false;
    render();
})();
