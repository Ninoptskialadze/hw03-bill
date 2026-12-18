// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;
// work out each share here
console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover:", leftover);
console.log("Friends are even:", friends % 2 === 0);
console.log("Enough money:", wallet >= share && bill > 0);
console.log("Bill is 87:", bill === 87);
// Number("ten") returns NaN because "ten" is not a valid number.
console.log(Number("ten"));
