/**
 * @openapi
 * components:
 *   schemas:
 *
 *     Lead:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *
 *         firstName:
 *           type: string
 *
 *         lastName:
 *           type: string
 *
 *         email:
 *           type: string
 *
 *         phone:
 *           type: string
 *
 *         vehicleOfInterest:
 *           type: string
 *
 *         status:
 *           type: string
 *           enum:
 *             - NEW
 *             - CONTACTED
 *             - QUALIFIED
 *             - FOLLOW_UP
 *             - LOST
 *
 *         dateReceived:
 *           type: string
 *           format: date-time
 *
 *     CreateLeadRequest:
 *       type: object
 *       required:
 *         - firstName
 *         - lastName
 *         - email
 *         - phone
 *         - vehicleOfInterest
 *         - source
 *         - status
 *         - dateReceived
 *       properties:
 *         firstName:
 *           type: string
 *           example: John
 *         lastName:
 *           type: string
 *           example: Doe
 *         email:
 *           type: string
 *           example: john@example.com
 *         phone:
 *           type: string
 *           example: +1-555-0123
 *         vehicleOfInterest:
 *           type: string
 *           example: 2024 Tesla Model 3
 *         source:
 *           type: string
 *           example: Website
 *         status:
 *           type: string
 *           example: NEW
 *         dateReceived:
 *           type: string
 *           format: date-time
 *           example: 2026-07-05T00:00:00.000Z
 *
 *     LeadStatusUpdate:
 *       type: object
 *       required:
 *         - status
 *       properties:
 *         status:
 *           type: string
 *           example: CONTACTED
 *
 * /leads:
 *   get:
 *     tags:
 *       - Leads
 *     summary: List leads
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *     responses:
 *       200:
 *         description: Paginated lead list
 *   post:
 *     tags:
 *       - Leads
 *     summary: Create a lead
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateLeadRequest'
 *           example:
 *             firstName: John
 *             lastName: Doe
 *             email: john@example.com
 *             phone: +1-555-0123
 *             vehicleOfInterest: 2024 Tesla Model 3
 *             source: Website
 *             status: NEW
 *             dateReceived: 2026-07-05T00:00:00.000Z
 *     responses:
 *       201:
 *         description: Lead created
 *
 * /leads/{id}:
 *   get:
 *     tags:
 *       - Leads
 *     summary: Get lead details
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lead details
 *
 * /leads/{id}/status:
 *   patch:
 *     tags:
 *       - Leads
 *     summary: Update a lead status
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LeadStatusUpdate'
 *           example:
 *             status: CONTACTED
 *     responses:
 *       200:
 *         description: Lead status updated
 */