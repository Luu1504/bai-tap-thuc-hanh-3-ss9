let orders = ["Đơn hàng A", "Đơn hàng B", "Đơn hàng C", "Đơn hàng D", "Đơn hang E"];

let revenues = [1500, 2800, 1200, -500, 3200];

let hasNegativeRevenue = false;
let allAbove500 = true;

for (let i = 0; i < revenues.length; i++) {
    if (revenues[i] < 0) {
        hasNegativeRevenue = true;
    }

    if (revenues[i] <= 500) {
        allAbove500 = false;
    }
}

console.log(`${hasNegativeRevenue}`);
console.log(`${allAbove500}`);

let netProfits = [];

for (let i = 0; i < revenues.length; i++) {
    let profit = revenues[i] * 0.1;
    netProfits.push(profit);
}

console.log(netProfits);