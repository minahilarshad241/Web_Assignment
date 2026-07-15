const express = require('express');
const router = express.Router();
const groupController = require('../controllers/groupController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.get('/', groupController.getGroups);
router.post('/', groupController.createGroup);
router.post('/join', groupController.joinGroup);
router.post('/note', groupController.addNote);
router.post('/chat', groupController.addChatMessage);
router.get('/:id', groupController.getGroupById);

module.exports = router;
