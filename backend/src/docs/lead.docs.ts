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
 */