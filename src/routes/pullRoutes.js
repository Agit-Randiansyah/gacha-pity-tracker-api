const express = require('express');
const router = express.Router();
const {
  createPull,
  getAllPulls,
  getPullById,
  updatePull,
  deletePull,
} = require('../controllers/pullController');

router.post('/', createPull);
router.get('/', getAllPulls);
router.get('/:id', getPullById);
router.put('/:id', updatePull);
router.delete('/:id', deletePull);

module.exports = router;