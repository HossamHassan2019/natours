const Tour = require('../models/tourModel');

// exports.checkID = (req , res , next , val) =>{
//         console.log(req.body);
//         if(req.params.id >= tours.length){
//         return res.status(404).json({
//             status: 'fail',
//             message:'invalid id'
//         })
//     }

//     next();
// }

// exports.checkBody = (req , res , next) =>{
//     const obj = req.body;

//     if(!obj.name || !obj.price){
//         return   res.status(400).json({
//             status: 'fail',
//             message:'bad request'
//         })
//     }
//     next();
// }

exports.getAllTours = async (req, res) => {
   try {
      const tours = await Tour.find();
      //console.log('getting all tours')
      res.status(200).json({
         status: 'success',
         results: tours.length,
         data: {
            tours,
         },
      });
   } catch (err) {
      res.status(404).json({
         status: 'fail',
         message: err,
      });
   }
};

exports.getTour = async (req, res) => {
   try {
      const tour = await Tour.findById(req.params.id);
      if (!tour) {
         return res.status(404).json({
            status: 'fail',
            message: 'No tour found with that ID',
         });
      }
      res.status(200).json({
         status: 'success',
         data: {
            tour,
         },
      });
   } catch (err) {
      res.status(404).json({
         status: 'fail',
         message: err,
      });
   }
};

exports.updateTour = async (req, res) => {
   try {
      const tour = await Tour.findByIdAndUpdate(req.params.id, req.body, {
         new: true,
         runValidators: true,
      });
      if (!tour) {
         return res.status(404).json({
            status: 'fail',
            message: 'No tour found with that ID',
         });
      }
      res.status(200).json({
         status: 'success',
         data: {
            tour,
         },
      });
   } catch (err) {
      res.status(404).json({
         status: 'fail',
         message: err,
      });
   }
};

exports.deleteTour = async (req, res) => {
   try {
      const tour = await Tour.findByIdAndDelete(req.params.id);
      if (!tour) {
         return res.status(404).json({
            status: 'fail',
            message: 'No tour found with that ID',
         });
      }
      res.status(204).json({
         status: 'success',
         data: null,
      });
   } catch (err) {
      res.status(404).json({
         status: 'fail',
         message: err,
      });
   }
};

exports.addTour = async (req, res) => {
   try {
      // const newTour = await new Tour(req.body);
      // newTour.save();
      const newTour = await Tour.create(req.body);
      res.status(201).json({
         status: 'success',
         data: {
            tour: newTour,
         },
      });
   } catch (err) {
      res.status(400).json({
         status: 'fail',
         message: err,
      });
   }
};
