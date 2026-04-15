const express = require("express");
const animalRouter = express.Router();

const { Animals} = require("../db/models");

animalRouter.get('/', async (req, res) => {
  try {
    const allAnimals = await Animals.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(allAnimals);
  } catch (error) {
    console.log("Ошибка получения животных:", error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});
animalRouter.get('/:id', async (req, res) => {
  try {
    const animal = await Animals.findByPk(req.params.id);
    if (!animal) {
      return res.status(404).json({ error: 'Animal not found' });
    }
    res.json(animal);
  } catch (error) {
    console.log("Ошибка получения животного:", error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});

animalRouter.post('/create', async(req, res) => {
    try {
        const { name, description, photo } = req.body
        const raw = await Animals.create({ name, description, photo })
        const animal = raw.get()
        res.json(animal)
    }catch(error) {
        console.log('Ошибка добавления нового животного', error.message);
        res.status(400).end()
    }
})
animalRouter.put('/:id', async(req, res) => {
    try{
        const id = parseInt(req.params.id)
        const { name, description, photo } = req.body
        const animal = await Animals.findByPk(id)
        if(!animal) {
            return res.status(404).json({ message: 'Животное не найдено' })
        }
        await animal.update({
            name,
            description,
            photo,
        })
        res.json(animal)
    }catch (error) {
        console.log('Ошибка изменения не добавлены: ', error.message);
        res.status(500).end()
    }
})
animalRouter.delete('/:id', async (req, res) => {
  try{
    const id = req.params.id
    await Animals.destroy( { where: { id: id } })
    res.status(204).end()
  }catch (error) {
    console.log('Ошибка удаления животного: ', error.message);
            res.status(500).end()
  }
})















module.exports = animalRouter;