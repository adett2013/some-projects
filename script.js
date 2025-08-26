const nameOnPass = "Arne";
console.log("Passenger Name:" + nameOnPass);

const nameOnId = "Arne Georg Dettmer";

const nameMatch = nameOnPass === nameOnId;

console.log('Id confirmed? ' + nameMatch);

const length = 18;
const doesLengthPass = length < 30;

const height = 56;
const doesHeightPass = height < 55;

const isHandBaggageEligible = doesHeightPass && doesLengthPass;
console.log('Is Hand Baggage Eligible?' + isHandBaggageEligible);

const flightDes = "Hamburg";
const returnFrom = "Hamburg";
const isRoundTrip = flightDes === returnFrom;
console.log('Round Trip Check? ' + isRoundTrip);

const bookings = 43;
const totalCapacity = 50;

const isFlightAvailable = bookings < totalCapacity;
console.log('Are seats avaliable? ' + isFlightAvailable);

document.querySelector("#name").innerHTML = nameOnPass;
document.querySelector("#id").innerHTML = nameMatch;
document.querySelector("#bag").innerHTML = isHandBaggageEligible;
document.querySelector("#des").innerHTML = isRoundTrip;
document.querySelector("#seat").innerHTML = isFlightAvailable;
