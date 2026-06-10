const express = require("express");
const router = express.Router();

const {
  getPersonas,
  getPersonaById,
  createPersona,
  updatePersona,
  deletePersona,
} = require("../controllers/persona.controller");

// Se agrega canalPreferido al modelo Persona para documentar el nuevo campo solicitado.
// minLength: 5 indica que debe tener mínimo 5 caracteres.
/**
 * @swagger
 * components:
 *   schemas:
 *     Persona:
 *       type: object
 *       properties:
 *         Id:
 *           type: integer
 *           example: 1
 *         Nombre:
 *           type: string
 *           example: Antoine
 *         Edad:
 *           type: integer
 *           example: 21
 *         EsEstudiante:
 *           type: boolean
 *           example: true
 *         Correo:
 *           type: string
 *           example: 73antocol@gmail.com
 *         Telefono:
 *           type: string
 *           example: "3134824603"
 *         canalPreferido:
 *           type: string
 *           minLength: 5
 *           example: WhatsApp
 */

// Ruta GET encargada de listar todos los registros.
// Permite verificar que canalPreferido se muestre correctamente.
/**
 * @swagger
 * /api/personas:
 *   get:
 *     summary: Obtener todas las personas
 *     tags: [Personas]
 *     responses:
 *       200:
 *         description: Lista de personas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Persona'
 */
router.get("/", getPersonas);

/**
 * @swagger
 * /api/personas/{id}:
 *   get:
 *     summary: Obtener una persona por ID
 *     tags: [Personas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la persona
 *     responses:
 *       200:
 *         description: Persona encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Persona'
 *       404:
 *         description: Persona no encontrada
 */
router.get("/:id", getPersonaById);

// Ruta POST para crear una nueva persona.
// Se incluye canalPreferido como nuevo campo requerido.
// El campo debe tener mínimo 5 caracteres.
/**
 * @swagger
 * /api/personas:
 *   post:
 *     summary: Crear una persona
 *     tags: [Personas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - Nombre
 *               - Edad
 *               - EsEstudiante
 *               - Correo
 *               - Telefono
 *               - canalPreferido
 *             properties:
 *               Nombre:
 *                 type: string
 *                 example: Antoine
 *               Edad:
 *                 type: integer
 *                 example: 21
 *               EsEstudiante:
 *                 type: boolean
 *                 example: true
 *               Correo:
 *                 type: string
 *                 example: 73antocol@gmail.com
 *               Telefono:
 *                 type: string
 *                 example: "3134824603"
 *               canalPreferido:
 *                 type: string
 *                 minLength: 5
 *                 example: WhatsApp
 *     responses:
 *       201:
 *         description: Persona creada correctamente
 *       400:
 *         description: Datos inválidos
 */
router.post("/", createPersona);

// Ruta PUT para editar una persona existente.
// Se permite actualizar canalPreferido junto con los demás datos.
// Se mantiene la validación de mínimo 5 caracteres.
/**
 * @swagger
 * /api/personas/{id}:
 *   put:
 *     summary: Actualizar una persona
 *     tags: [Personas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la persona
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - Nombre
 *               - Edad
 *               - EsEstudiante
 *               - Correo
 *               - Telefono
 *               - canalPreferido
 *             properties:
 *               Nombre:
 *                 type: string
 *                 example: Juan
 *               Edad:
 *                 type: integer
 *                 example: 25
 *               EsEstudiante:
 *                 type: boolean
 *                 example: false
 *               Correo:
 *                 type: string
 *                 example: juan@email.com
 *               Telefono:
 *                 type: string
 *                 example: "3001234567"
 *               canalPreferido:
 *                 type: string
 *                 minLength: 5
 *                 example: Correo
 *     responses:
 *       200:
 *         description: Persona actualizada correctamente
 *       400:
 *         description: Datos inválidos
 *       404:
 *         description: Persona no encontrada
 */
router.put("/:id", updatePersona);

/**
 * @swagger
 * /api/personas/{id}:
 *   delete:
 *     summary: Eliminar una persona
 *     tags: [Personas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la persona
 *     responses:
 *       200:
 *         description: Persona eliminada correctamente
 *       404:
 *         description: Persona no encontrada
 */
router.delete("/:id", deletePersona);

module.exports = router;