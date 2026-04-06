const cars = [
    {
        name: "Toyota Supra",
        price: "$50,000",
        image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738"
    },
    {
        name: "Lamborghini Aventador",
        price: "$400,000",
        image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b"
    },
    {
        name: "BMW M4",
        price: "$70,000",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e"
    },
    {
        name: "Tesla Model S",
        price: "$90,000",
        image: "https://images.unsplash.com/photo-1511391039245-9d1c9d7c4f3b"
    }
];

const carList = document.getElementById("carList");

cars.forEach(car => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <img src="${car.image}" alt="${car.name}">
        <h3>${car.name}</h3>
        <p class="price">${car.price}</p>
        <button onclick="buyCar('${car.name}')">Buy Now</button>
    `;

    carList.appendChild(card);
});

function buyCar(name) {
    alert("You selected: " + name);
}