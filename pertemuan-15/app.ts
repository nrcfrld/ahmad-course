// let items = ["apple", "mango"];


// Type
type Product = {
    id: number;
    name: string;
    price: number;
    readonly createdAt: Date;
};

const product1 : Product = {
    id: 1,
    name: "Sapu",
    price: 2000,
    createdAt: new Date()
};

// product1.createdAt = new Date();

const products : Product[] = [];

products.push(product1);

products.push({
    id: 2,
    name: "Iphone 17",
    price: 1500000,
    createdAt: new Date()
});

console.log(products);

