const express = require('express');
const seekerCtrl = require('../controllers/seekerCtrl');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/profile', auth, seekerCtrl.saveProfile);
router.get('/profile', auth, seekerCtrl.getProfile);
router.get('/browse-jobs', auth, seekerCtrl.browseJobs);

module.exports = router;
