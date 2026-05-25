import { Router } from 'express';
import { CustomerController } from '../controllers/customer.controller';
import {
  validate_create_customer,
  validate_update_customer,
  validate_customer_filter,
} from '../validators/customer.validator';

const router = Router();
const controller = new CustomerController();

/**
 * @swagger
 * /api/customers:
 *   post:
 *     summary: Create a new customer
 *     tags: [Customers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - full_name
 *             properties:
 *               full_name:
 *                 type: string
 *                 example: "Nguyen Van An"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "an.nguyen@gmail.com"
 *               phone_number:
 *                 type: string
 *                 example: "0901000001"
 *               company_name:
 *                 type: string
 *                 example: "ABC Technology"
 *               notes:
 *                 type: string
 *                 example: "Potential enterprise customer"
 *               status:
 *                 type: string
 *                 enum: [LEAD, ACTIVE, INACTIVE]
 *                 example: "LEAD"
 *     responses:
 *       201:
 *         description: Customer created successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post(
  '/',
  validate_create_customer,
  controller.create_customer,
);

/**
 * @swagger
 * /api/customers:
 *   get:
 *     summary: Get all customers with pagination and filters
 *     tags: [Customers]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by name, email, phone, or company
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [LEAD, ACTIVE, INACTIVE]
 *         description: Filter by status
 *       - in: query
 *         name: email
 *         schema:
 *           type: string
 *         description: Filter by email
 *       - in: query
 *         name: phone_number
 *         schema:
 *           type: string
 *         description: Filter by phone number
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *           maximum: 100
 *         description: Items per page
 *       - in: query
 *         name: sort_by
 *         schema:
 *           type: string
 *           default: created_at
 *         description: Sort field
 *       - in: query
 *         name: sort_order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *         description: Sort order
 *     responses:
 *       200:
 *         description: Customers retrieved successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.get(
  '/',
  validate_customer_filter,
  controller.get_customers,
);

/**
 * @swagger
 * /api/customers/{id}:
 *   get:
 *     summary: Get a customer by ID
 *     tags: [Customers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Customer ID
 *     responses:
 *       200:
 *         description: Customer retrieved successfully
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Internal server error
 */
router.get(
  '/:id',
  controller.get_customer_by_id,
);

/**
 * @swagger
 * /api/customers/{id}:
 *   put:
 *     summary: Update a customer
 *     tags: [Customers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Customer ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               full_name:
 *                 type: string
 *                 example: "Nguyen Van An"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "an.nguyen@gmail.com"
 *               phone_number:
 *                 type: string
 *                 example: "0901000001"
 *               company_name:
 *                 type: string
 *                 example: "ABC Technology"
 *               notes:
 *                 type: string
 *                 example: "Potential enterprise customer"
 *               status:
 *                 type: string
 *                 enum: [LEAD, ACTIVE, INACTIVE]
 *                 example: "ACTIVE"
 *     responses:
 *       200:
 *         description: Customer updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Internal server error
 */
router.put(
  '/:id',
  validate_update_customer,
  controller.update_customer,
);

/**
 * @swagger
 * /api/customers/{id}:
 *   delete:
 *     summary: Delete a customer (soft delete)
 *     tags: [Customers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Customer ID
 *     responses:
 *       200:
 *         description: Customer deleted successfully
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Internal server error
 */
router.delete(
  '/:id',
  controller.delete_customer,
);

export default router;
