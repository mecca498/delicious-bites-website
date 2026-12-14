
const form = document.getElementById("order-form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const customer = document.getElementById("customer").value;
    const food = document.getElementById("food").value;

    alert(
        "Thank you, " + customer +
        "! Your order for " + food +
        " has been received."
    );

    form.reset();

});
