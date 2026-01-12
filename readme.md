# Procurement Form – Client-Side Validation & Error Simulation

## Project Overview
This module is part of the **Wholesale Produce Management System** for **KGL Groceries LTD**.

The purpose of this form is to **record procurement details** (produce, tonnage, costs, dealer information) while ensuring that **invalid or missing data is never processed**.

To achieve this, the system uses **pre-execution JavaScript validation** with **error simulation**.


## Key Features
- Mandatory field validation
- Pre-execution error checking (before calculations or submission)
- User-friendly inline error messages
- Input format validation (numbers, phone format)
- Prevents incorrect procurement records
- Realistic ERP-style behavior


## What is Pre-Execution Validation?
Pre-execution validation means:

 The system checks all form inputs **before** running any business logic (calculations, database submission, profit computation).

### Flow:
1. User clicks **Record Procurement**
2. JavaScript validates inputs
3. If errors exist → show messages and stop execution
4. If inputs are valid → calculations and submission proceed

This prevents:
- Empty records
- Negative values
- Incorrect pricing
- Invalid dealer contact details

---

## Validation Rules Implemented

| Field | Validation Rule | Error Message |
|------|-----------------|---------------|
| Produce Name | Minimum 2 characters | Produce name must be at least 2 characters |
| Produce Type | Minimum 2 characters | Produce type must be at least 2 characters |
| Tonnage | Must be > 0 | Tonnage must be greater than 0 |
| Cost per Ton | Must be > 0 | Cost must be greater than 0 |
| Sale Price | Must be > 0 | Sale price must be greater than 0 |
| Dealer Name | Minimum 3 characters | Dealer name must be at least 3 characters |
| Dealer Contact | Ugandan format `+256XXXXXXXXX` | Invalid phone number format |

---

## Error Simulation
Error simulation mimics **real user mistakes**, such as:

- Submitting an empty form
- Entering zero or negative numbers
- Using an incorrect phone number
- Setting sale price lower than cost price

### Example:
If a user submits the form with no data:
- Red error messages appear under each field
- Input borders turn red
- No calculations are performed
- Form submission is blocked

This behavior matches real-world inventory and ERP systems.

---

## Technologies Used
- HTML5
- CSS3
- Vanilla JavaScript (no frameworks)

---

## JavaScript Validation Logic (Summary)
- Uses `submit` event listener
- Uses `preventDefault()` to stop form submission
- Checks all inputs before executing main logic
- Uses a shared `hasError` flag to block execution
- Displays errors using `<small>` elements
- Applies error styling dynamically

---

## Why This Approach is Important
- Ensures data integrity
- Improves user experience
- Prevents financial calculation errors
- Reduces backend validation load
- Follows professional software development practices

---

## How to Test the Simulation
1. Open the procurement form
2. Click **Record Procurement** with empty fields
3. Observe inline error messages
4. Fix fields one by one
5. Submit successfully when all inputs are valid

---

## Future Improvements
- Real-time validation while typing
- Disable submit button until valid
- Backend validation (PHP / Node.js)
- Toast notifications instead of inline errors
- Database integration

---

## Author
**Mulume Aksanti**  
KGL Groceries LTD

