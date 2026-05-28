
/* ================= ЗАВДАННЯ 1 ================= */

const field = document.getElementById("field");
const ball = document.getElementById("ball");

field.addEventListener("click", function(event){

    let rect = field.getBoundingClientRect();

    let x = event.clientX - rect.left - ball.offsetWidth / 2;
    let y = event.clientY - rect.top - ball.offsetHeight / 2;

    if(x < 0){
        x = 0;
    }

    if(y < 0){
        y = 0;
    }

    if(x > field.clientWidth - ball.offsetWidth){
        x = field.clientWidth - ball.offsetWidth;
    }

    if(y > field.clientHeight - ball.offsetHeight){
        y = field.clientHeight - ball.offsetHeight;
    }

    ball.style.left = x + "px";
    ball.style.top = y + "px";

});


/* ================= ЗАВДАННЯ 2 ================= */

const nameInput = document.getElementById("nameInput");
const nameError = document.getElementById("nameError");

nameInput.addEventListener("input", function(){

    let value = nameInput.value;

    if(/\d/.test(value)){

        nameError.textContent =
            "Ім'я не повинно містити цифри!";

    }
    else if(value.length < 3 || value.length > 20){

        nameError.textContent =
            "Ім'я повинно містити від 3 до 20 символів!";

    }
    else{

        nameError.textContent = "";

    }

});


/* ================= ЗАВДАННЯ 3 ================= */

const headers =
    document.querySelectorAll(".accordion-header");

headers.forEach(header => {

    header.addEventListener("click", function(){

        const content = header.nextElementSibling;

        if(content.style.display === "block"){

            content.style.display = "none";

        }
        else{

            content.style.display = "block";

        }

    });

});


/* ================= ЗАВДАННЯ 4 ================= */

const scrollBtn =
    document.getElementById("scrollBtn");

window.addEventListener("scroll", function(){

    if(window.scrollY > 300){

        scrollBtn.style.display = "block";

    }
    else{

        scrollBtn.style.display = "none";

    }

});

scrollBtn.addEventListener("click", function(){

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* ================= ЗАВДАННЯ 5 ================= */

const editableText =
    document.getElementById("editableText");

let isEditing = false;

document.addEventListener("keydown", function(event){

    if(event.ctrlKey && event.key === "e"){

        event.preventDefault();

        if(!isEditing){

            let text = editableText.innerText;

            editableText.innerHTML = `
                <textarea id="editor">${text}</textarea>
            `;

            isEditing = true;

        }

    }

    if(event.ctrlKey && event.key === "s"){

        event.preventDefault();

        if(isEditing){

            let newText =
                document.getElementById("editor").value;

            editableText.innerHTML = newText;

            isEditing = false;

        }

    }

});


/* ================= ЗАВДАННЯ 6 ================= */

const table =
    document.getElementById("myTable");

table.addEventListener("mouseover", function(event){

    if(event.target.tagName === "TD"){

        event.target.style.background = "orange";
        event.target.style.color = "white";

    }

});

table.addEventListener("mouseout", function(event){

    if(event.target.tagName === "TD"){

        event.target.style.background = "";
        event.target.style.color = "";

    }

});


/* ================= ЗАВДАННЯ 7 ================= */

const countries = [
    "Україна",
    "Польща",
    "Німеччина",
    "Франція",
    "Італія",
    "Іспанія",
    "Канада",
    "США",
    "Японія",
    "Китай",
    "Бразилія",
    "Австралія",
    "Швеція",
    "Норвегія",
    "Фінляндія"
];

const countryInput =
    document.getElementById("countryInput");

const suggestions =
    document.getElementById("suggestions");

countryInput.addEventListener("input", function(){

    let value = this.value.toLowerCase();

    suggestions.innerHTML = "";

    if(value === ""){
        return;
    }

    let filtered = countries.filter(country =>
        country.toLowerCase().startsWith(value)
    );

    filtered.forEach(country => {

        let div = document.createElement("div");

        div.classList.add("suggestion");

        div.textContent = country;

        div.addEventListener("click", function(){

            countryInput.value = country;

            suggestions.innerHTML = "";

        });

        suggestions.appendChild(div);

    });

});
