const fs = require("fs");
const csv = require("csv-parser");
const Customer = require("../models/Customer");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const processCustomerImport = async (filePath) => {
  const validRecords = [];
  const invalidRecords = [];
  const duplicateRecords = [];

  const seenEmails = new Set();
  let rowNumber = 1;

  // Step 1: Read and validate CSV
  await new Promise((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (row) => {
        rowNumber++;

        const firstName = (row.firstName || "").trim();
        const lastName = (row.lastName || "").trim();
        const email = (row.email || "").trim().toLowerCase();
        const phone = (row.phone || "").trim();

        const errors = [];

        if (!firstName) errors.push("First name is required");
        if (!lastName) errors.push("Last name is required");

        if (!email) {
          errors.push("Email is required");
        } else if (!EMAIL_REGEX.test(email)) {
          errors.push("Invalid email format");
        }

        if (errors.length > 0) {
          invalidRecords.push({
            row: rowNumber,
            email,
            errors,
          });
          return;
        }

        // Check duplicates inside CSV
        if (seenEmails.has(email)) {
          duplicateRecords.push({
            row: rowNumber,
            email,
            reason: "Duplicate email in CSV",
          });
          return;
        }

        seenEmails.add(email);

        validRecords.push({
          firstName,
          lastName,
          email,
          phone: phone || null,
        });
      })
      .on("end", resolve)
      .on("error", reject);
  });

  // Step 2: Find existing customers in MongoDB
  const emails = validRecords.map((customer) => customer.email);

  const existingCustomers = await Customer.find(
    { email: { $in: emails } },
    { email: 1, _id: 0 },
  ).lean();

  const existingEmails = new Set(
    existingCustomers.map((customer) => customer.email),
  );

  // Step 3: Separate new customers and database duplicates
  const newCustomers = [];

  for (const customer of validRecords) {
    if (existingEmails.has(customer.email)) {
      duplicateRecords.push({
        email: customer.email,
        reason: "Customer already exists in database",
      });
    } else {
      newCustomers.push(customer);
    }
  }

  // Step 4: Insert new customers
  let insertedCount = 0;

  if (newCustomers.length > 0) {
    const result = await Customer.insertMany(newCustomers, { ordered: false });

    insertedCount = result.length;
  }

  // Step 5: Return import summary
  return {
    totalProcessed: rowNumber - 1,
    imported: insertedCount,
    invalid: invalidRecords.length,
    duplicates: duplicateRecords.length,
    invalidRecords,
    duplicateRecords,
  };
};

module.exports = {
  processCustomerImport,
};
