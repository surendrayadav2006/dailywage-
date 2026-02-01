const db = require('../config/db');

// SAVE/UPDATE SEEKER PROFILE
exports.saveProfile = async (req, res) => {
  const connection = await db.getConnection();
  try {
    const { workTypes, expectedWage, hoursAvailability, customHours, availableDays, location, experience } = req.body;

    if (!workTypes || !Array.isArray(workTypes) || workTypes.length === 0) {
      return res.status(400).json({ message: 'Select at least one work type' });
    }

    await connection.beginTransaction();

    // Check if seeker exists
    const [existing] = await connection.query('SELECT id FROM seekers WHERE user_id = ?', [req.user.id]);
    let seekerId;

    if (existing.length > 0) {
      seekerId = existing[0].id;
      await connection.query(
        `UPDATE seekers SET expected_wage = ?, hours_availability = ?, custom_hours = ?, location = ?, experience = ? WHERE id = ?`,
        [expectedWage, hoursAvailability, customHours || null, location, experience || null, seekerId]
      );
      
      await connection.query('DELETE FROM seeker_work_types WHERE seeker_id = ?', [seekerId]);
      await connection.query('DELETE FROM seeker_available_days WHERE seeker_id = ?', [seekerId]);
    } else {
      const [result] = await connection.query(
        `INSERT INTO seekers (user_id, expected_wage, hours_availability, custom_hours, location, experience) VALUES (?, ?, ?, ?, ?, ?)`,
        [req.user.id, expectedWage, hoursAvailability, customHours || null, location, experience || null]
      );
      seekerId = result.insertId;
    }

    // Insert work types
    if (workTypes.length > 0) {
      const workTypeValues = workTypes.map(type => [seekerId, type]);
      await connection.query('INSERT INTO seeker_work_types (seeker_id, work_type) VALUES ?', [workTypeValues]);
    }

    // Insert available days
    if (availableDays && availableDays.length > 0) {
      const dayValues = availableDays.map(day => [seekerId, day]);
      await connection.query('INSERT INTO seeker_available_days (seeker_id, day) VALUES ?', [dayValues]);
    }

    await connection.commit();

    const profile = await getSeekerProfile(seekerId);
    res.json({ message: 'Profile saved successfully', profile });
  } catch (err) {
    await connection.rollback();
    console.error('Save seeker profile error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  } finally {
    connection.release();
  }
};

// GET SEEKER PROFILE
exports.getProfile = async (req, res) => {
  try {
    const [seekers] = await db.query('SELECT id FROM seekers WHERE user_id = ?', [req.user.id]);

    if (seekers.length === 0) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    const profile = await getSeekerProfile(seekers[0].id);
    res.json(profile);
  } catch (err) {
    console.error('Get seeker profile error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// BROWSE JOBS
exports.browseJobs = async (req, res) => {
  try {
    const [jobs] = await db.query(
      `SELECT p.*, u.name as employer_name, u.phone FROM providers p
       JOIN users u ON p.user_id = u.id
       ORDER BY p.created_at DESC LIMIT 50`
    );

    res.json({ jobs });
  } catch (err) {
    console.error('Browse jobs error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// HELPER: Get complete seeker profile
async function getSeekerProfile(seekerId) {
  const [profiles] = await db.query(
    `SELECT s.*, u.name, u.phone FROM seekers s
     JOIN users u ON s.user_id = u.id WHERE s.id = ?`,
    [seekerId]
  );

  if (profiles.length === 0) return null;

  const profile = profiles[0];
  const [workTypes] = await db.query('SELECT work_type FROM seeker_work_types WHERE seeker_id = ?', [seekerId]);
  const [availableDays] = await db.query('SELECT day FROM seeker_available_days WHERE seeker_id = ?', [seekerId]);

  return {
    id: profile.id,
    userId: { id: profile.user_id, name: profile.name, phone: profile.phone },
    workTypes: workTypes.map(wt => wt.work_type),
    expectedWage: parseFloat(profile.expected_wage),
    hoursAvailability: profile.hours_availability,
    customHours: profile.custom_hours,
    availableDays: availableDays.map(ad => ad.day),
    location: profile.location,
    experience: profile.experience,
    createdAt: profile.created_at,
    updatedAt: profile.updated_at
  };
}

module.exports.getSeekerProfile = getSeekerProfile;
