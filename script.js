const contacts = [
    {
        name: "Тарас",
        email: "taras.shevchenko@ukr.net",
        phone: "+380501112211",
        message: "Автор «Кобзаря»."
    },
    {
        name: "Леся ",
        email: "lesia.ukrainka@ukr.net",
        phone: "+380501111112",
        message: "Лісову пісня."
    },
    {
        name: "Іван",
        email: "ivan.franko@ukr.net",
        phone: "+380691111113",
        message: "сусід."
    },
    {
        name: "Микола",
        email: "mykola.lysenko@ukr.net",
        phone: "+380986591114",
        message: "Музчна школа."
    },
    {
        name: "Соломія",
        email: "solomiia.krushelnytska@ukr.net",
        phone: "+38965691115",
        message: "Опера."
    },
    {
        name: "Ліна",
        email: "lina.kostenko@ukr.net",
        phone: "+380501965476",
        message: "сусідка знизу."
    },
    {
        name: "Василь",
        email: "vasyl.stus@ukr.net",
        phone: "+380501957117",
        message: "Адвокат."
    },
    {
        name: "Олександр",
        email: "oleksandr.dovzhenko@ukr.net",
        phone: "+380503214518",
        message: "Кінотеатр. Лавігна."
    },
    {
        name: "Марія",
        email: "mariia.prymachenko@ukr.net",
        phone: "+380501111119",
        message: "Музей. ЗАст. нач. відділу."
    },
    {
        name: "Катерина",
        email: "kateryna.bilokur@ukr.net",
        phone: "+380501111120",
        message: "ДП ДІЯ"
    },
    {
        name: "В'ячеслав",
        email: "viacheslav.chornovil@ukr.net",
        phone: "+3805011987521",
        message: "Той самий з ВР."
    },
    {
        name: "Михайло",
        email: "mykhailo.hrushevskyi@ukr.net",
        phone: "+380991111122",
        message: "Прийняльня. ОФіс."
    },
    {
        name: "Іван",
        email: "ivan.mazepa@ukr.net",
        phone: "+380501111123",
        message: "Гетьман."
    },
    {
        name: "Пилип",
        email: "pylyp.orlyk@ukr.net",
        phone: "+380501111124",
        message: "розмова про саме те."
    },
    {
        name: "Симон",
        email: "symon.petliura@ukr.net",
        phone: "+380501111125",
        message: "ТЦК Сол. район"
    },
    {
        name: "Степан",
        email: "stepan.bandera@ukr.net",
        phone: "+380501695126",
        message: "Помічник"
    },
    {
        name: "Роман",
        email: "roman.shukhevych@ukr.net",
        phone: "+380661111127",
        message: "Військ."
    },
    {
        name: "Левко",
        email: "levko.lukianenko@ukr.net",
        phone: "+380596511128",
        message: "Кум дядька петра."
    },
    {
        name: "Іван",
        email: "ivan.dziuba@ukr.net",
        phone: "+380501111129",
        message: "Літературознавець»."
    },
    {
        name: "Алла Горська",
        email: "alla.horska@ukr.net",
        phone: "+380501111130",
        message: "Художниця і діячка шістдесятництва. Символ культурного спротиву."
    },
    {
        name: "Павло Тичина",
        email: "pavlo.tychyna@ukr.net",
        phone: "+380501111131",
        message: "Поет. Один із найяскравіших новаторів української поезії XX століття."
    },
    {
        name: "Максим Рильський",
        email: "maksym.rylskyi@ukr.net",
        phone: "+380501111132",
        message: "Поет і перекладач. Збагатив українську літературу класичною гармонією стилю."
    },
    {
        name: "Олесь Гончар",
        email: "oles.honchar@ukr.net",
        phone: "+380501111133",
        message: "Письменник. Автор роману «Собор», що став знаковим твором української прози."
    },
    {
        name: "Іван Котляревський",
        email: "ivan.kotliarevskyi@ukr.net",
        phone: "+380501111134",
        message: "Письменник. Засновник нової української літератури, автор «Енеїди»."
    },
    {
        name: "Григорій Сковорода",
        email: "hryhorii.skovoroda@ukr.net",
        phone: "+380501111135",
        message: "Філософ і поет. Відомий своїм вченням про самопізнання і внутрішню свободу."
    },
    {
        name: "Марко Кропивницький",
        email: "marko.kropyvnytskyi@ukr.net",
        phone: "+380501111136",
        message: "Драматург і актор. Один із творців професійного українського театру."
    },
    {
        name: "Марія Заньковецька",
        email: "mariia.zankovetska@ukr.net",
        phone: "+380501111137",
        message: "Акторка. Одна з перших зірок української сцени."
    },
    {
        name: "Сергій Параджанов",
        email: "serhii.paradzhanov@ukr.net",
        phone: "+380501111138",
        message: "Кінорежисер. Автор фільму «Тіні забутих предків», класики світового кіно."
    },
    {
        name: "Володимир Івасюк",
        email: "volodymyr.ivasiuk@ukr.net",
        phone: "+380501111139",
        message: "Композитор і поет. Автор пісні «Червона рута», що стала легендою."
    },
    {
        name: "Леонід Каденюк",
        email: "leonid.kadeniuk@ukr.net",
        phone: "+380501111140",
        message: "Космонавт і льотчик. Перший космонавт незалежної України."
    }
];

const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");
const searchInput = document.getElementById("search");
const list = document.getElementById("list");
const progressText = document.getElementById("progress");
const progressFill = document.getElementById("progressFill");
const submitBtn = document.getElementById("submitBtn");
const charCounter = document.getElementById("charCounter");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const messageError = document.getElementById("messageError");

const nameIcon = document.getElementById("nameIcon");
const emailIcon = document.getElementById("emailIcon");
const phoneIcon = document.getElementById("phoneIcon");
const messageIcon = document.getElementById("messageIcon");

function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightText(text, searchValue) {
    if (!searchValue.trim()) {
        return text;
    }

    const safeSearch = escapeRegExp(searchValue.trim());
    const regex = new RegExp(`(${safeSearch})`, "gi");
    return text.replace(regex, "<mark>$1</mark>");
}

function showContacts(items, searchValue = "") {
    list.innerHTML = "";

    if (items.length === 0) {
        const li = document.createElement("li");
        li.textContent = "Нічого не знайдено";
        list.appendChild(li);
        return;
    }

    items.forEach(function(contact) {
        const li = document.createElement("li");
        li.innerHTML = `
            <div class="contact-main">
                <span class="contact-name">${highlightText(contact.name, searchValue)}</span>
                <div class="contact-details">
                    <div><strong>Email:</strong> ${contact.email}</div>
                    <div><strong>Телефон:</strong> ${contact.phone}</div>
                    <div><strong>Опис:</strong> ${contact.message}</div>
                </div>
            </div>
            <button class="delete-btn" type="button" aria-label="Видалити контакт">❌</button>
        `;
        list.appendChild(li);
    });
}

function setFieldState(input, icon, errorElement, isValid, errorMessage) {
    input.classList.remove("valid", "invalid");

    if (input.value.trim() === "") {
        icon.textContent = "";
        errorElement.textContent = "";
        return;
    }

    if (isValid) {
        input.classList.add("valid");
        icon.textContent = "✓";
        icon.style.color = "green";
        errorElement.textContent = "";
    } else {
        input.classList.add("invalid");
        icon.textContent = "✗";
        icon.style.color = "red";
        errorElement.textContent = errorMessage;
    }
}

function validateName() {
    const value = nameInput.value.trim();
    const isValid = /^[A-Za-zА-Яа-яІіЇїЄєҐґ\s'-]{2,}$/.test(value);
    setFieldState(nameInput, nameIcon, nameError, isValid, "Ім’я має містити щонайменше 2 літери");
    return isValid;
}

function validateEmail() {
    const value = emailInput.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    setFieldState(emailInput, emailIcon, emailError, isValid, "Введіть коректний email");
    return isValid;
}

function validatePhone() {
    const value = phoneInput.value.trim();
    const isValid = /^\+380\d{9}$/.test(value);
    setFieldState(phoneInput, phoneIcon, phoneError, isValid, "Формат телефону: +380XXXXXXXXX");
    return isValid;
}

function validateMessage() {
    const value = messageInput.value.trim();
    const isValid = value.length >= 20 && value.length <= 500;
    setFieldState(messageInput, messageIcon, messageError, isValid, "Повідомлення має містити від 20 до 500 символів");
    return isValid;
}

function updateCharCounter() {
    charCounter.textContent = `${messageInput.value.length} / 500`;
}

function updateProgress() {
    const nameValid = validateName();
    const emailValid = validateEmail();
    const phoneValid = validatePhone();
    const messageValid = validateMessage();

    let count = 0;
    if (nameValid) count++;
    if (emailValid) count++;
    if (phoneValid) count++;
    if (messageValid) count++;

    const percent = (count / 4) * 100;
    progressText.textContent = `Прогрес: ${percent}%`;
    progressFill.style.width = `${percent}%`;
    submitBtn.disabled = percent !== 100;
}

function debounce(callback, delay) {
    let timer;

    return function() {
        clearTimeout(timer);
        timer = setTimeout(callback, delay);
    };
}

const debouncedValidation = debounce(function() {
    updateCharCounter();
    updateProgress();
}, 300);

const debouncedSearch = debounce(function() {
    const value = searchInput.value.toLowerCase().trim();

    const filtered = contacts.filter(function(contact) {
        return contact.name.toLowerCase().includes(value);
    });

    showContacts(filtered, searchInput.value);
}, 300);

showContacts(contacts);

nameInput.addEventListener("input", debouncedValidation);
emailInput.addEventListener("input", debouncedValidation);
phoneInput.addEventListener("input", debouncedValidation);
messageInput.addEventListener("input", debouncedValidation);

searchInput.addEventListener("input", debouncedSearch);

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const newContact = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        message: messageInput.value.trim()
    };

    const existingContact = contacts.find(function(contact) {
        return contact.name.toLowerCase() === newContact.name.toLowerCase();
    });

    if (existingContact) {
        existingContact.email = newContact.email;
        existingContact.phone = newContact.phone;
        existingContact.message = newContact.message;
        alert("Контакт оновлено");
    } else {
        contacts.push(newContact);
        alert("Контакт додано");
    }

    showContacts(contacts);
    form.reset();

    updateCharCounter();
    progressText.textContent = "Прогрес: 0%";
    progressFill.style.width = "0%";
    submitBtn.disabled = true;

    [nameInput, emailInput, phoneInput, messageInput].forEach(function(input) {
        input.classList.remove("valid", "invalid");
    });

    [nameIcon, emailIcon, phoneIcon, messageIcon].forEach(function(icon) {
        icon.textContent = "";
    });

    [nameError, emailError, phoneError, messageError].forEach(function(error) {
        error.textContent = "";
    });
});

list.addEventListener("click", function(e) {
    const deleteButton = e.target.closest(".delete-btn");
    const contactName = e.target.closest(".contact-name");

    if (deleteButton) {
        const li = deleteButton.closest("li");
        const nameText = li.querySelector(".contact-name").textContent;

        const index = contacts.findIndex(function(contact) {
            return contact.name === nameText;
        });

        if (index !== -1) {
            contacts.splice(index, 1);
        }

        showContacts(contacts, searchInput.value);
        return;
    }

    if (contactName) {
        const cleanName = contactName.textContent;

        const selectedContact = contacts.find(function(contact) {
            return contact.name === cleanName;
        });

        if (selectedContact) {
            nameInput.value = selectedContact.name;
            emailInput.value = selectedContact.email;
            phoneInput.value = selectedContact.phone;
            messageInput.value = selectedContact.message;

            updateCharCounter();
            updateProgress();
        }
    }
});

document.body.addEventListener("click", function() {
    console.log("Клік дійшов до body (bubbling)");
});

document.body.addEventListener("click", function() {
    console.log("capturing");
}, true);

updateCharCounter();
updateProgress();