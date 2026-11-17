interface Product {
    id: number;
    name: string;
    price: number;
    readonly createdAt: Date;
};

// Produk makanan itu dia punya expired_date
interface FoodProduct extends Product {
    expiredAt: Date;
}

const foodList : FoodProduct[] = [];

foodList.push({
    id: 1,
    name: "Nasi Goreng",
    price: 15000,
    createdAt: new Date(),
    expiredAt: new Date()
});

console.log(foodList);

// 
interface Vehicle {
    id: number;
    color: string;
    year: string;
};

interface LandVehicle extends Vehicle {
    tiresCount : number;
    fuelType : string;
}

interface Car extends LandVehicle {
    
}

interface ElectricCar extends Car {

}

interface Motor extends LandVehicle {
   
}

