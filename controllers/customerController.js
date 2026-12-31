const { model } = require("mongoose");
const customerService = require("../services/customerService");
const { Result } = require("express-validator");
const { processCustomerImport } = require("../services/customerImportService");
const fs = require("fs/promises")

const createCustomer = async (req, res, next) => {
  try {
    const customer = await customerService.createCustomer(req.body);

    res.status(201).json({
      succes: true,
      message: "Customer created successfully",
      data: customer,
    });
  } catch (error) {
    next(error);
  }
};

const getAllCustomers = async (req, res, next) => {
  try {
    const Result = await customerService.getAllCustomers(req.query);

    res.status(200).json({
      sussess: true,
      message: "Customers retrieved successfully",
      data: Result.customers,
      pagination: Result.pagination,
    });
  } catch (error) {
    next(error);
  }
};

const getCustomerById = async (req, res, next) => {
  try {
    const customer = await customerService.getCustomerById(req.params.id);

    if (!customer) {
      return res.status(404).json({
        succes: false,
        message: "Customer not found",
      });
    }

    res.status(200).json({
      succes: true,
      data: customer,
    });
  } catch (error) {
    next(error);
  }
};

const updateCustomer = async (req, res, next) => {
  try {
    const customer = await customerService.updateCustomer(
      req.params.id,
      req.body,
    );

    if (!customer) {
      return res.status(404).json({
        succes: false,
        message: "Customer not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Customer updated successfully",
      data: customer,
    });
  } catch (error) {
    next(error);
  }
};

const deleteCustomer = async (req, res, next) => {
  try {
    const customer = await customerService.deleteCustomer(req.params.id);

    if (!customer) {
      return res.status(404).json({
        succes: false,
        message: "Customer not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Customer deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const importCustomers = async (req, res, next) => {
    try {
        if (!req.file){
            return res.status(400).json({
                succes: false,
                message: "Please upload a CSV file"
            });
        }

        const result = await processCustomerImport(
            req.file.path
        );

        res.status(200).json({
            success: true,
            message: "Customer import completed",
            data: result
        });
    } catch (error) {
        next(error)
    } finally {
        if (req.file) {
            await fs.unlink(req.file.path).catch(() => {})
        }
    }
}

module.exports = {
  createCustomer,
  getAllCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
  importCustomers,
};
