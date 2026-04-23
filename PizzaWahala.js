const prompt = require("prompt-sync")();


numberOfGuests = prompt("How many guests are coming to the pizza party? ");
pizzaType = prompt("What type of pizza do you want to order? (SapaSize, SmallMoney, BigBoys or Odogwu) ");

if (pizzaType === "SapaSize") {
    pizzaPricePerBox = 2000;
    numberOfSlicesPerPizza = 4;

} else if (pizzaType === "SmallMoney") {
    pizzaPricePerBox = 2400;
    numberOfSlicesPerPizza = 6;

} else if (pizzaType === "BigBoys") {
    pizzaPricePerBox = 3000;
    numberOfSlicesPerPizza = 8;

} else if (pizzaType === "Odogwu") {
    pizzaPricePerBox = 4200;
    numberOfSlicesPerPizza = 12;

} else {
    console.log("Invalid pizza type. Please choose from SapaSize, SmallMoney, BigBoys or Odogwu.");
}

numberOfBoxes = Math.ceil(numberOfGuests / numberOfSlicesPerPizza);
totalCost = numberOfBoxes * pizzaPricePerBox;
remainingSlices = (numberOfBoxes * numberOfSlicesPerPizza) - numberOfGuests;
console.log("The total cost of the pizza order is: " + totalCost);
console.log("The number of remaining slices is: " + remainingSlices);
console.log("The " + numberOfBoxes + " boxes of " + pizzaType + " pizza will be ordered for " + numberOfGuests + " guests.");
console.log("Thank you for using Pizza Wahala! Enjoy your pizza party!");