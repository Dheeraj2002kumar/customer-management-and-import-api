const Customer = require("../models/Customer")

const createCustomer = async (customerData) => {
    const customer = await Customer.create(customerData);
    return customer;
}

const getAllCustomers = async () => {
    return await Customer.find().sort({ createdAt: -1 });
}

const getCustomerById = async (id) => {
    return await Customer.findById(id)
}

const updateCustomer = async (id, updateData) => {
    return await Customer.findByIdAndUpdate(
        id, 
        updateData,
        {
            new: true,
            runValidators: true
        }
    )
}

const deleteCustomer = async (id) => {
    return await Customer.findByIdAndUpdate(id);
}

module.exports = {
    createCustomer,
    getAllCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer
};