require("dotenv").config();

const express = require("express")
const cors = require("cors")
const helmet = require("helmet")

const connectDB = require("./config/db")

const customerRoutes = require("./routes/customerRoutes")

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

// health check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Customer API is running"
    })
})

app.use("/api/customers", customerRoutes)

const startServer = async () => {
    try{
        await connectDB()

        const PORT = process.env.PORT || 5002

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`)
        })
    } catch (error){
        console.error("Server startup failed:", error.message);
        process.exit(1)
    }
}

startServer();