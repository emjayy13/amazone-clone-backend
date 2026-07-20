const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

mongoose.connect(process.env.MONGO_URI)
.then(async () => {

    await Product.deleteMany();

    await Product.insertMany([
        {
        title: "Apple iPhone 16",
        price: 79999,
        image: "https://m.media-amazon.com/images/I/71xb2xkN5qL._SX679_.jpg",
        description: "Latest Apple iPhone 16"
        },
        {
            title: "Samsung Galaxy S25",
            price: 69999,
            image: "https://mdsmobile.ae/cdn/shop/files/onlineexclusive_sm-s938_galaxys25ultra_front_titaniumjadegreen_241114.jpg?v=1754053331",
            description: "Samsung flagship phone"
        },
        {
            title: "MacBook Air M4",
            price: 119999,
            image: "https://m.media-amazon.com/images/I/71f5Eu5lJSL._SX679_.jpg",
            description: "Apple Laptop"
        },
        {
            title: "Sony Headphones",
            price: 14999,
            image: "https://m.media-amazon.com/images/I/61+btxzpfDL._SX679_.jpg",
            description: "Noise Cancelling Headphones"
        },
        {
            title: "Apple Watch",
            price: 34999,
            image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/45-cell-alum-silver-sport-band-storm-blue-s9?wid=2000&hei=2000&fmt=jpeg&qlt=95&.v=1693325586544",
            description: "Smart Watch"
        },
        {
            title: "Nike Shoes",
            price: 5999,
            image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQXEGg8NqWeSrEWHcvA9dVgnyH73-K4MI7wU8dFZxEBmpMcNOLFTiLhsJMpgCy0cQKInP814U-0d23qahcMkQUYvN7v2Ca9",
            description: "Running Shoes"
        }
    ]);

    console.log("Products inserted");

    process.exit();

});