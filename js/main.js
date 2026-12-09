document.addEventListener("DOMContentLoaded", () => {
    //Маніпуляція елементами

    //Знаходимо всі елементи з класом .stat-card і змінюємо їм стиль
    const statCards = document.querySelectorAll(".stat-card");
    statCards.forEach((card) => {
        card.style.backgroundColor = "#eef2ff";
        card.style.borderRadius = "12px";
    });

    //Додаємо новий <p> у кінець <main> через createElement() та append()
    const mainEl = document.querySelector("main");
    if (mainEl) {
        const noteParagraph = document.createElement("p");
        noteParagraph.id = "dynamic-main-note";
        noteParagraph.textContent = "Слідкуй за оновленнями спільноти YAWN та реєструйся на події.";
        noteParagraph.style.textAlign = "center";
        noteParagraph.style.margin = "16px 0";
        mainEl.append(noteParagraph);
    }
    //Динамічна зміна контенту

    //Автоматично показуємо поточну дату у футері сайту
    const firstFooterCol = document.querySelector("footer .footer-col");
    if (firstFooterCol) {
        const currentDateEl = document.createElement("p");
        currentDateEl.className = "current-date";
        const formattedDate = new Date().toLocaleDateString("uk-UA", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
        currentDateEl.textContent = `Актуальна дата: ${formattedDate}`;
        firstFooterCol.append(currentDateEl);
    }

    //Кнопка "Показати більше", яка розкриває прихований блок тексту (акордеон)
    const heroSection = document.querySelector(".hero");
    if (heroSection) {
        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "btn btn-outline accordion-toggle";
        toggleBtn.textContent = "Показати більше";
        toggleBtn.setAttribute("aria-expanded", "false");

        //Відступ зверху 
        toggleBtn.style.display = "inline-block";
        toggleBtn.style.marginTop = "20px";

        const extraInfo = document.createElement("div");
        extraInfo.className = "accordion-content";
        extraInfo.textContent =
            "У YAWN можна знайти команду для проєктів, отримати менторську підтримку та спробувати себе в івентах, дизайні чи IT.";
        //Початково блок прихований (можна також керувати через CSS-клас)
        extraInfo.style.display = "none";
        extraInfo.style.marginTop = "12px";

        toggleBtn.addEventListener("click", () => {
            const isHidden = extraInfo.style.display === "none";
            extraInfo.style.display = isHidden ? "block" : "none";
            toggleBtn.setAttribute("aria-expanded", String(isHidden));
            toggleBtn.textContent = isHidden ? "Приховати" : "Показати більше";
        });

        heroSection.append(toggleBtn, extraInfo);
    }



    //=================================================================================================================================333333333333333333333
    //перемикання теми
    const heroForTheme = document.querySelector(".hero");
    if (heroForTheme) {
        const themeBtn = document.createElement("button");
        themeBtn.type = "button";
        themeBtn.id = "theme-toggle-btn";
        themeBtn.className = "btn btn-purple";
        themeBtn.textContent = "Змінити тему";
        themeBtn.style.display = "inline-block";
        themeBtn.style.marginTop = "20px";
        themeBtn.style.marginLeft = "12px";

        themeBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-theme");
            const isDark = document.body.classList.contains("dark-theme");
            themeBtn.setAttribute("aria-pressed", String(isDark));
        });

        heroForTheme.append(themeBtn);
    }
    //Події миші та клавіатури
    //Підсвітка меню навігації при наведенні миші через JS-клас (не CSS :hover)
    const navLinks = document.querySelectorAll("header nav a, footer nav a");
    navLinks.forEach((link) => {
        link.addEventListener("mouseenter", () => {
            link.classList.add("nav-hover-js");
        });

        link.addEventListener("mouseleave", () => {
            link.classList.remove("nav-hover-js");
        });
    });

    //Зміна розміру шрифту на сторінці клавішами ArrowUp та ArrowDown
    let currentFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const minFontSize = 12;
    const maxFontSize = 26;
    const stepSize = 2;

    document.addEventListener("keydown", (event) => {
        //Не змінюємо шрифт, коли користувач друкує текст у полі вводу або textarea
        const tag = event.target.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || event.target.isContentEditable) {
            return;
        }

        if (event.key === "ArrowUp") {
            event.preventDefault();
            currentFontSize = Math.min(maxFontSize, currentFontSize + stepSize);
            document.documentElement.style.fontSize = `${currentFontSize}px`;
        } else if (event.key === "ArrowDown") {
            event.preventDefault();
            currentFontSize = Math.max(minFontSize, currentFontSize - stepSize);
            document.documentElement.style.fontSize = `${currentFontSize}px`;
        }
    });

});




