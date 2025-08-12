const express = require('express');
const {createGoods, getAllGoods, updateGoods, deleteGoods} = require('../controller/groceriesController')


const router = express.Router();

router.post('/goods', createGoods);
router.get('/goods', getAllGoods);
router.put('/goods/:id', updateGoods);
router.delete('/delete-good/:id', deleteGoods)







module.exports = router;