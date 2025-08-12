const groceriesDB = require('../database/groceriesDB.json');

const { v4: uuid } = require('uuid');
const fs = require('fs')

const createGoods = (req, res) => {
  const { storeName, good, unitPrice, quantity, isAvailable } = req.body;

  const goods = {
    id: uuid(),
    storeName,
    good,
    unitPrice,
    quantity,
    isAvailable
  };

  const totalPrice = quantity * unitPrice;
  const goodsWithTotalPrice = {
    ...goods,
    totalPrice
  };

  groceriesDB.push(goodsWithTotalPrice)
  updateDB(groceriesDB);

  res.status(201).json({
    message: 'Goods created successfully',
    data: goods
  })
};

const getAllGoods = (req, res) => {
  if (groceriesDB.length == 0) {
    res.status(200).json({
      message: 'Goods DataBase is empty'
    })
  } else {
    res.status(200).json({
      message: 'All goods found',
      data: groceriesDB
    })
  }
};

const updateGoods = (req, res) => {
  const id = req.params.id;
  const { storeName, good, unitPrice, quantity, isAvailable } = req.body;

  const goods = groceriesDB.find((good) => good.id === id);

  if (goods) {
   res.status(200).json({
     message: `Good with ID: ${id} updated`,
    data: goods
    });
  }  else {
    res.status(404).json({
      message: 'Good not found'
    })
  }

  goods.storeName = storeName;
  goods.good = good;
  goods.unitPrice = unitPrice;
  goods.quantity = quantity;
  goods.isAvailable = isAvailable;
  goods.totalPrice = quantity * unitPrice;

  updateDB(groceriesDB);
  res.json({ message: 'Goods updated', data: goods });
};

const deleteGoods = (req, res) => {
  const id = req.params.id;

  const index = groceriesDB.findIndex(good => good.id === id);

  if (index === -1) {
     res.status(404).json({
       message: 'Goods not found'
    });
  } else {
    groceriesDB.splice(index, 1);
  updateDB(groceriesDB);

  res.json({
     message: 'Goods deleted successfully'
  });
  }

  groceriesDB.splice(index, 1);
  updateDB(groceriesDB);

  res.json({ message: 'Goods deleted successfully' });
};




function updateDB(data) {
  fs.writeFile('./database/groceriesDB.json', JSON.stringify(data, null, 2), 'utf-8', (err, data) => {
    if (err) {
      console.log('Error writing to file', err);

    } else {
      return data
    }
  })
}

module.exports = {
  createGoods,
  getAllGoods,
  updateGoods,
  deleteGoods
}