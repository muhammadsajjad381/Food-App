const authMiddleware = require('../middlewares/authMiddleware');
const {
  createCategoryController,
  getAllCategoriesController,
  updateCategoryController,
  deleteCategoryController,
} = require('../controllers/categoryController');
const express = require('express');

const router = express.Router();

// CREATE CATEGORY || POST
router.post('/create', authMiddleware, createCategoryController);

// GET ALL CATEGORIES || GET
router.get('/getAll', getAllCategoriesController);

// UPDATE CATEGORY || PUT
router.put('/update/:id', authMiddleware, updateCategoryController);

// DELETE CATEGORY || DELETE
router.delete('/delete/:id', authMiddleware, deleteCategoryController);


module.exports = router