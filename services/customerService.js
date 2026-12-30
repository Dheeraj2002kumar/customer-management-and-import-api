const Customer = require("../models/Customer")

const createCustomer = async (customerData) => {
    const customer = await Customer.create(customerData);
    return customer;
}

const getAllCustomers = async (query) => {
    const page = Math.max(1, parseInt(query.page, 10) || 1)

    const limit = Math.min(
        100, 
        Math.max(1, parseInt(query.limit, 10) || 10)
    )

    const skip = (page - 1) * limit;

    const filter = {};

    // search customer name or email
    if (query.search){
        const search = query.search.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        filter.$or = [
            { firstName: { $regex: search, $options: "i" }},
            { lastName: { $regex: search, $options: "i" }},
            { email: { $regex: search, $options: "i" }}
        ]
    }

    // filter by status
    if (query.status){
        if (!["active", "inactive"].includes(query.status)){
            const error = new Error("Invalid customer status")
            error.statusCode = 400
            throw error;
        }

        filter.status = query.status
    }

    const allowedSortFields = [
        "createdAt",
        "firstName",
        "lastName",
        "email"
    ]

    const sortBy = allowedSortFields.includes(query.sortBy)
        ? query.sortBy
        : "createdAt";

    const order = query.order === "asc" ? 1 : -1;

    const sort = {
        [sortBy]: order,
        _id: 1
    }

    const [customers, totalRecords] = await Promise.all([
        Customer.find(filter)
            .sort(sort)
            .skip(skip)
            .limit(limit)
            .lean(),

        Customer.countDocuments(filter)
    ])

    const totalPages = Math.ceil(totalRecords / limit);

    return {
        customers,
        pagination: {
            currentPage: page,
            limit,
            totalRecords,
            totalPages,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1
        }
    };
};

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