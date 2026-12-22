// delivery.js - Canculates delivery fee and decides whether delivery is free.
// Rules: Free delivery if isMember is true OR orderTotal >= 50; otherwise 3 = 0.5 * distasnceKm.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const perKmFee = 0.5;
const calculatedFee = baseFee +  distanceKm * perKmFee;

// decision
let isFreeDelivery = false;
let deliveryFee = calculatedFee;

if (isMember || orderTotal >= 50) {
    isFreeDelivery = true;
    deliveryFee = 0;
}
// result
const statusText =isFreeDelivery ? "free" : "paid";
console.log(
    `Order total: ${orderTotal}, distance: ${distanceKm} km, member: ${isMember} -> delivery is ${statusText} (fee: ${deliveryFee})`
);