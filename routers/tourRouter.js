const express = require('express');
const {getAllTours , addTour , getTour , updateTour , deleteTour , checkID , checkBody} = require('../controllers/tourController');

const tourRouter = express.Router();



// tourRouter.param('id' , checkID);

tourRouter
.route('/')
.get(getAllTours)
.post(addTour);

tourRouter
.route('/:id')
.get(getTour)   
.patch(updateTour)
.delete(deleteTour);

module.exports = tourRouter;