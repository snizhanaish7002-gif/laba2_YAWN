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
    // Отримуємо збережену тему
    const savedTheme = localStorage.getItem("yawn-theme");
    // Відновлюємо темну тему, якщо вона була обрана раніше
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
    }

    // Зміна логотипів залежно від теми
    function updateLogoImages() {
        const isDark = document.body.classList.contains("dark-theme");

        // Знаходимо логотипи за наявними класами
        const logos = document.querySelectorAll(".logo, .brand-logo");

        logos.forEach(function (logo) {
            const lightSrc = logo.dataset.lightSrc;
            const darkSrc = logo.dataset.darkSrc;

            if (isDark && darkSrc) {
                logo.src = darkSrc;
            } else if (!isDark && lightSrc) {
                logo.src = lightSrc;
            }
        });
    }
    // Встановлюємо правильні логотипи після завантаження сторінки
    updateLogoImages();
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
            updateLogoImages();
            const isDark = document.body.classList.contains("dark-theme");
            localStorage.setItem("yawn-theme", isDark ? "dark" : "light");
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

    // ==========================================
    const forms = document.querySelectorAll("form");

    forms.forEach(function (form) {

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            //Видаляємо попередні повідомлення про помилки
            form.querySelectorAll(".js-error").forEach(function (error) {
                error.remove();
            });

            form.querySelectorAll(".js-invalid").forEach(function (field) {
                field.classList.remove("js-invalid");
            });

            //Видаляємо попереднє повідомлення про успіх
            const oldSuccess = form.querySelector(".js-success");
            if (oldSuccess) {
                oldSuccess.remove();
            }

            let isValid = true;

            // Отримуємо всі поля форми, зчитуємо та перевіряємо кожне поле
            const fields = form.querySelectorAll("input, textarea, select");
            fields.forEach(function (field) {

                const value = field.value.trim();
                const fieldName = (field.name || "").toLowerCase();
                let errorMessage = "";

                // Перевірка обов'язкових полів
                if (field.required && field.type === "checkbox" && !field.checked) {
                    errorMessage = "Потрібно надати згоду.";
                } else if (field.required && field.type !== "checkbox" && value === "") {
                    errorMessage = "Заповніть це поле.";
                }

                // Перевірка імені: мінімум 3 символи
                if (
                    !errorMessage &&
                    ["name", "fullname", "contact_person", "candidate_name", "org_name"].includes(fieldName)
                ) {
                    if (value.length < 3) {
                        errorMessage = "Ім'я має містити щонайменше 3 символи.";
                    }
                }

                // Перевірка електронної пошти
                if (!errorMessage && field.type === "email" && value !== "") {
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

                    if (!emailPattern.test(value)) {
                        errorMessage = "Введіть коректну електронну адресу.";
                    }
                }

                // Перевірка повідомлення: мінімум 10 символів
                if (
                    !errorMessage &&
                    field.tagName === "TEXTAREA" &&
                    value.length < 10
                ) {
                    errorMessage = "Повідомлення має містити щонайменше 10 символів.";
                }

                // Якщо знайдена помилка — підсвічуємо поле
                if (errorMessage) {
                    isValid = false;

                    field.classList.add("js-invalid");

                    // Створюємо текст помилки під полем
                    const error = document.createElement("span");
                    error.className = "js-error";
                    error.textContent = errorMessage;

                    field.insertAdjacentElement("afterend", error);
                }
            });

            // Якщо всі поля заповнені правильно
            if (isValid) {
                const formData = new FormData(form);
                console.log("Дані надісланої форми:");

                formData.forEach(function (value, key) {
                    console.log(key + ": " + value);
                });

                // Показуємо повідомлення про успішне надсилання
                const success = document.createElement("p");
                success.className = "js-success";
                success.textContent = "Форма успішно надіслана!";

                form.appendChild(success);
                form.reset();
            }
        });
    });
});



