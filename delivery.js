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
let deliveryFee = 0;

if (isMember || orderTotal >= 50) {
    isFreeDelivery = true;
    deliveryFee = 0;
} else {
    deliveryFee = calculatedFee;
}
// result 
console.log(`order total: ${orderTotal}, distance: ${distanceKm} Km, member: ${isMember} -> fee: ${deliveryFee}`);
