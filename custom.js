const myBtn = document.querySelector(".myBtn");
const myContent = document.querySelector("#myContent");
const myBtns = document.querySelectorAll(".myBtn");
console.log(myBtns);


myBtns.forEach(function(button) {

    button.addEventListener("click", function() {

        const accordionItem = button.closest(".accordion-item");

        const answer = accordionItem.querySelector(".answer");

        answer.classList.toggle("hidden");

    });

});