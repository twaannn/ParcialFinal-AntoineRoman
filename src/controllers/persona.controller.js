const { sql } = require("../config/db");

// GET - Obtener todas las personas
const getPersonas = async (req, res) => {
  try {
    const result = await sql.query("SELECT * FROM Personas");
    res.json(result.recordset);
  } catch (error) {
    console.error("Error al obtener personas:", error);
    res.status(500).json({ message: "Error al obtener personas", error });
  }
};

// GET BY ID - Obtener una persona por Id
const getPersonaById = async (req, res) => {
  try {
    const { id } = req.params;

    const request = new sql.Request();
    request.input("Id", sql.Int, Number(id));

    const result = await request.query(`
      SELECT * FROM Personas
      WHERE Id = @Id
    `);

    if (result.recordset.length === 0) {
      return res.status(404).json({ message: "Persona no encontrada" });
    }

    res.json(result.recordset[0]);
  } catch (error) {
    console.error("Error al obtener persona:", error);
    res.status(500).json({ message: "Error al obtener persona", error });
  }
};

// Función auxiliar para validar los datos antes de crear o actualizar
const validarPersona = ({ Nombre, Edad, EsEstudiante, Correo, Telefono, canalPreferido }) => {
  if (
    !Nombre ||
    Edad === undefined ||
    EsEstudiante === undefined ||
    !Correo ||
    !Telefono ||
    !canalPreferido
  ) {
    return "Todos los campos son obligatorios";
  }

  // Validación: canalPreferido debe tener mínimo 5 caracteres.
  if (canalPreferido.trim().length < 5) {
    return "El canal preferido debe tener mínimo 5 caracteres";
  }

  return null;
};

// POST - Crear persona
const createPersona = async (req, res) => {
  try {
    // Se extraen los datos enviados desde Angular, incluyendo canalPreferido.
    const { Nombre, Edad, EsEstudiante, Correo, Telefono, canalPreferido } = req.body;

    const errorValidacion = validarPersona({
      Nombre,
      Edad,
      EsEstudiante,
      Correo,
      Telefono,
      canalPreferido
    });

    if (errorValidacion) {
      return res.status(400).json({ message: errorValidacion });
    }

    const request = new sql.Request();

    request.input("Nombre", sql.VarChar, Nombre.trim());
    request.input("Edad", sql.Int, Number(Edad));
    request.input("EsEstudiante", sql.Bit, Boolean(EsEstudiante));
    request.input("Correo", sql.VarChar, Correo.trim());
    request.input("Telefono", sql.VarChar, Telefono.trim());
    request.input("canalPreferido", sql.VarChar, canalPreferido.trim());

    // Se registra la persona en la tabla Personas con los nuevos campos.
    const result = await request.query(`
      INSERT INTO Personas (Nombre, Edad, EsEstudiante, Correo, Telefono, canalPreferido)
      OUTPUT INSERTED.*
      VALUES (@Nombre, @Edad, @EsEstudiante, @Correo, @Telefono, @canalPreferido)
    `);

    res.status(201).json({
      message: "Persona creada correctamente",
      persona: result.recordset[0]
    });
  } catch (error) {
    console.error("Error al crear persona:", error);
    res.status(500).json({ message: "Error al crear persona", error });
  }
};

// PUT - Actualizar persona
const updatePersona = async (req, res) => {
  try {
    const { id } = req.params;

    // Aquí también se debe extraer canalPreferido para poder editarlo.
    const { Nombre, Edad, EsEstudiante, Correo, Telefono, canalPreferido } = req.body;

    const errorValidacion = validarPersona({
      Nombre,
      Edad,
      EsEstudiante,
      Correo,
      Telefono,
      canalPreferido
    });

    if (errorValidacion) {
      return res.status(400).json({ message: errorValidacion });
    }

    const request = new sql.Request();

    request.input("Id", sql.Int, Number(id));
    request.input("Nombre", sql.VarChar, Nombre.trim());
    request.input("Edad", sql.Int, Number(Edad));
    request.input("EsEstudiante", sql.Bit, Boolean(EsEstudiante));
    request.input("Correo", sql.VarChar, Correo.trim());
    request.input("Telefono", sql.VarChar, Telefono.trim());
    request.input("canalPreferido", sql.VarChar, canalPreferido.trim());

    // Se actualizan los datos de la persona, incluyendo canalPreferido.
    const result = await request.query(`
      UPDATE Personas
      SET Nombre = @Nombre,
          Edad = @Edad,
          EsEstudiante = @EsEstudiante,
          Correo = @Correo,
          Telefono = @Telefono,
          canalPreferido = @canalPreferido
      OUTPUT INSERTED.*
      WHERE Id = @Id
    `);

    if (result.recordset.length === 0) {
      return res.status(404).json({ message: "Persona no encontrada" });
    }

    res.json({
      message: "Persona actualizada correctamente",
      persona: result.recordset[0]
    });
  } catch (error) {
    console.error("Error al actualizar persona:", error);
    res.status(500).json({ message: "Error al actualizar persona", error });
  }
};

// DELETE - Eliminar persona
const deletePersona = async (req, res) => {
  try {
    const { id } = req.params;

    const request = new sql.Request();
    request.input("Id", sql.Int, Number(id));

    const result = await request.query(`
      DELETE FROM Personas
      OUTPUT DELETED.*
      WHERE Id = @Id
    `);

    if (result.recordset.length === 0) {
      return res.status(404).json({ message: "Persona no encontrada" });
    }

    res.json({
      message: "Persona eliminada correctamente",
      persona: result.recordset[0]
    });
  } catch (error) {
    console.error("Error al eliminar persona:", error);
    res.status(500).json({ message: "Error al eliminar persona", error });
  }
};

module.exports = {
  getPersonas,
  getPersonaById,
  createPersona,
  updatePersona,
  deletePersona
};