const express = require('express');
const providerCtrl = require('../controllers/providerCtrl');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/profile', auth, providerCtrl.saveProfile);
router.get('/profile', auth, providerCtrl.getProfile);
router.get('/browse-workers', auth, providerCtrl.browseWorkers);

module.exports = router;
