
const form = document.getElementById("recommendationForm");
const recommendationList = document.getElementById("recommendationList");
const modal = document.getElementById("confirmationModal");
const closeModalButton = document.getElementById("closeModal");


document.getElementById("year").textContent = new Date().getFullYear();

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    const name = document.getElementById("recommenderName").value.trim();
    const message = document.getElementById("recommendationText").value.trim();

    // Check empty message
    if (message === "") {
        alert("Please enter a recommendation!");
        return;
    }

    
    const card = document.createElement("blockquote");
    card.className = "quote-card";

    const quoteMark = document.createElement("span");
    quoteMark.className = "quote-mark";
    quoteMark.textContent = "“";

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    const citation = document.createElement("cite");

    if (name !== "") {
        citation.textContent = "— " + name;
    } else {
        citation.textContent = "— Portfolio Visitor";
    }

    card.appendChild(quoteMark);
    card.appendChild(paragraph);
    card.appendChild(citation);

   
    recommendationList.appendChild(card);

   
    form.reset();

    
    modal.hidden = false;

});

closeModalButton.addEventListener("click", function() {
    modal.hidden = true;
});


modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        modal.hidden = true;
    }

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        modal.hidden = true;
    }

});