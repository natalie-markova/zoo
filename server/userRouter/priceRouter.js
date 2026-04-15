const express = require("express");
const priceRouter = express.Router();


const { Prices } = require("../db/models");

priceRouter.get('/', async (req, res) => {
  try {
    const allPrices = await Prices.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(allPrices);
  } catch (error) {
    console.log("Ошибка получения тарифов:", error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});
priceRouter.get('/:id', async (req, res) => {
  try {
    const price = await Prices.findByPk(req.params.id);
    if (!price) {
      return res.status(404).json({ error: 'Price not found' });
    }
    res.json(price);
  } catch (error) {
    console.log("Ошибка получения тарифа:", error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});
priceRouter.put('/:id', async(req, res) => {
    try{
        const id = parseInt(req.params.id)
        const { type, adult_price, child_price, is_weekend } = req.body
        console.log(req.body);
        const price = await Prices.findByPk(id)
        if(!price) {
            return res.status(404).json({ message: 'Тариф не найден' })
        }
        await price.update({
            adult_price,
            type,
            is_weekend,
            child_price
        })
        res.json(price)
    }catch (error) {
        console.log('Ошибка изменения не добавлены: ', error.message);
        res.status(500).end()
    }
})


module.exports = priceRouter;











