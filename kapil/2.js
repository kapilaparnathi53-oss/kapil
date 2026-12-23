let cart = [
    { name: "Laptop", price: 40000, quantity: 1 },
    { name: "Mouse", price: 600, quantity: 2 },
    { name: "Keyboard", price: 800, quantity: 1 },
    { name: "Pen", price: 20, quantity: 5 }
];


let products = cart.map(p => ({
    ...p,
    total: p.price * p.quantity
}));

console.log("Shopping Cart:");

products.forEach(p => {
    console.log(`${p.name} = ₹${p.total}`);
});


let bill = products.reduce((sum, p) => sum + p.total, 0);

console.log("\nFinal Bill:", bill);


let costly = products.filter(p => p.price > 500);

console.log("\nProducts above ₹500:");

costly.forEach(p => {
    console.log(p.name);
});

console.log(`\nTotal Bill Amount: ₹${bill}`);