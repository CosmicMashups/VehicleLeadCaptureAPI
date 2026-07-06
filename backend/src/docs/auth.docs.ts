/**
 * @openapi
 * /auth/login:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Authenticate a user and return a JWT
 *     description: Returns a bearer token and public user profile.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *           example:
 *             email: admin@vehicleleadcapture.com
 *             password: Password123!
 *     responses:
 *       200:
 *         description: Authentication successful
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               data:
 *                 token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *                 user:
 *                   id: 550e8400-e29b-41d4-a716-446655440000
 *                   email: admin@vehicleleadcapture.com
 *                   role: ADMIN
 *       401:
 *         description: Invalid credentials
 */
