const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());


mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB connected");
})
.catch((err)=>{
    console.log(err);
});


app.get("/", (req,res)=>{
    res.send("Amazon Clone Backend Running");
});


const PORT = process.env.PORT || 5000;

const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);

const productRoutes = require("./routes/productRoutes");

app.use("/api/products", productRoutes);

const cartRoutes = require("./routes/cartRoutes");

app.use("/api/cart", cartRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});