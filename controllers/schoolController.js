const db = require("../config/db");

// Add School
exports.addSchool = async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;

    const sql = `
      INSERT INTO schools (name, address, latitude, longitude)
      VALUES (?, ?, ?, ?)
    `;

    const [result] = await db.execute(sql, [
      name,
      address,
      latitude,
      longitude
    ]);

    res.status(201).json({
      message: "School added successfully",
      schoolId: result.insertId
    });
  } catch (err) {
    res.status(500).json({ message: "Database error", error: err });
  }
};


// List Schools
exports.listSchools = async (req, res) => {
  try {
    const { latitude, longitude } = req.query;

    const [results] = await db.execute("SELECT * FROM schools");

    const getDistance = require("../utils/distance");

    const schoolsWithDistance = results.map((school) => {
      const distance = getDistance(
        parseFloat(latitude),
        parseFloat(longitude),
        school.latitude,
        school.longitude
      );

      return {
        ...school,
        distance: parseFloat(distance.toFixed(2))
      };
    });

    schoolsWithDistance.sort((a, b) => a.distance - b.distance);

    res.json(schoolsWithDistance);
  } catch (err) {
    res.status(500).json(err);
  }
};