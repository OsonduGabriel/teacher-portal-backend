const express = require('express');
const { Section } = require('../models');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// Teachers get only the sections assigned to them; admins get all.
router.get('/', requireAuth, async (req, res) => {
  try {
    const order = [['sortOrder', 'ASC']];
    const sections =
      req.user.role === 'admin'
        ? await Section.findAll({ order })
        : await req.user.getSections({ order, joinTableAttributes: [] });

    res.json(
      sections.map((s) => ({
        id: s.id,
        slug: s.slug,
        title: s.title,
        description: s.description,
        url: s.url,
      }))
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
