const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/")
    },

    filename: (req, file, cb) => {
        cb(
            null, 
            `customers-${Date.now()}${path.extname(file.originalname)}`
        )
    }
})

const fileFilter = (req, file, cb) => {
    const extension = path.extname(file.originalname).toLocaleLowerCase();

    if (extension !== ".csv"){
        return cb(new Error("Only CSV file are allowed"))
    }

    cb(null, true);
}

const upload = multer ({
    storage,
    fileFilter, 
    limits: {
        fileSize: 5 * 1024 * 1024
    }
})

module.exports = upload