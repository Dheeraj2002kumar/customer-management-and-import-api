const express = require("express");

const router = express.Router();

const upload = require("../middleware/errorMiddleware");
const {
  createCustomer,
  getAllCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
  importCustomers,
} = require("../controllers/customerController");

router.post("/", createCustomer);

router.get("/", getAllCustomers);

router.post("/import", upload.single("space"), importCustomers);

router.get("/:id", getCustomerById);

router.put("/:id", updateCustomer);

router.delete("/:id", deleteCustomer);

module.exports = router;
