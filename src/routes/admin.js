const express = require('express');
const { User, Section } = require('../models');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();
router.use(requireAuth, requireAdmin);

// List all users with their assigned sections
router.get('/users', async (req, res) => {
  const users = await User.findAll({
    attributes: ['id', 'name', 'email', 'role', 'approved', 'createdAt'],
    include: [{ model: Section, attributes: ['id'], through: { attributes: [] } }],
    order: [['createdAt', 'DESC']],
  });
  res.json(
    users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      approved: u.approved,
      createdAt: u.createdAt,
      sectionIds: u.Sections.map((s) => s.id),
    }))
  );
});

// Approve/unapprove a user and set which sections they can see
router.patch('/users/:id', async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  if (typeof req.body.approved === 'boolean') {
    if (user.id === req.user.id && !req.body.approved) {
      return res.status(400).json({ message: 'You cannot unapprove yourself' });
    }
    user.approved = req.body.approved;
  }
  if (['admin', 'teacher'].includes(req.body.role)) {
    if (user.id === req.user.id && req.body.role !== 'admin') {
      return res.status(400).json({ message: 'You cannot remove your own admin role' });
    }
    user.role = req.body.role;
  }
  await user.save();

  if (Array.isArray(req.body.sectionIds)) {
    await user.setSections(req.body.sectionIds);
  }
  res.json({ message: 'Saved' });
});

router.delete('/users/:id', async (req, res) => {
  if (Number(req.params.id) === req.user.id) {
    return res.status(400).json({ message: 'You cannot delete yourself' });
  }
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  await user.destroy();
  res.json({ message: 'Deleted' });
});

// Edit section title / description / link (e.g. next year's new sheets)
router.put('/sections/:id', async (req, res) => {
  const section = await Section.findByPk(req.params.id);
  if (!section) return res.status(404).json({ message: 'Section not found' });

  const { title, description, url } = req.body;
  if (title !== undefined) section.title = title;
  if (description !== undefined) section.description = description;
  if (url !== undefined) section.url = url;
  await section.save();
  res.json({ message: 'Saved' });
});

module.exports = router;
