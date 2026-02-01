const db = require('../config/db');

// SAVE/UPDATE PROVIDER PROFILE
exports.saveProfile = async (req, res) => {
  try {
    const { workType, budgetPerDay, workersNeeded, workingHours, customHours, location, workDescription } = req.body;

    if (!workType || !budgetPerDay || !workersNeeded || !workingHours || !location) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const [existing] = await db.query('SELECT id FROM providers WHERE user_id = ?', [req.user.id]);

    if (existing.length > 0) {
      await db.query(
        `UPDATE providers SET work_type = ?, budget_per_day = ?, workers_needed = ?, working_hours = ?, custom_hours = ?, location = ?, work_description = ? WHERE user_id = ?`,
        [workType, budgetPerDay, workersNeeded, workingHours, customHours || null, location, workDescription || null, req.user.id]
      );
    } else {
      await db.query(
        `INSERT INTO providers (user_id, work_type, budget_per_day, workers_needed, working_hours, custom_hours, location, work_description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [req.user.id, workType, budgetPerDay, workersNeeded, workingHours, customHours || null, location, workDescription || null]
      );
    }

    const profile = await getProviderProfile(req.user.id);
    res.json({ message: 'Profile saved successfully', profile });
  } catch (err) {
    console.error('Save provider profile error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// GET PROVIDER PROFILE
exports.getProfile = async (req, res) => {
  try {
    const profile = await getProviderProfile(req.user.id);
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    res.json(profile);
  } catch (err) {
    console.error('Get provider profile error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// BROWSE WORKERS
exports.browseWorkers = async (req, res) => {
  try {
    const [workers] = await db.query(
      `SELECT s.*, u.name, u.phone FROM seekers s
       JOIN users u ON s.user_id = u.id
       ORDER BY s.created_at DESC LIMIT 50`
    );

    // Fetch work types for each worker
    const workersWithTypes = await Promise.all(
      workers.map(async (worker) => {
        const [workTypes] = await db.query(
          'SELECT work_type FROM seeker_work_types WHERE seeker_id = ?',
          [worker.id]
        );
        return {
          ...worker,
          workTypes: workTypes.map(wt => wt.work_type)
        };
      })
    );

    res.json({ workers: workersWithTypes });
  } catch (err) {
    console.error('Browse workers error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// HELPER: Get provider profile
async function getProviderProfile(userId) {
  const [profiles] = await db.query(
    `SELECT p.*, u.name, u.phone FROM providers p
     JOIN users u ON p.user_id = u.id WHERE p.user_id = ?`,
    [userId]
  );

  if (profiles.length === 0) return null;

  const profile = profiles[0];
  return {
    id: profile.id,
    userId: { id: profile.user_id, name: profile.name, phone: profile.phone },
    workType: profile.work_type,
    budgetPerDay: parseFloat(profile.budget_per_day),
    workersNeeded: profile.workers_needed,
    workingHours: profile.working_hours,
    customHours: profile.custom_hours,
    location: profile.location,
    workDescription: profile.work_description,
    createdAt: profile.created_at,
    updatedAt: profile.updated_at
  };
}

module.exports.getProviderProfile = getProviderProfile;
