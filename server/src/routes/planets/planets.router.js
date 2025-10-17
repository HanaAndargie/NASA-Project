const express = require('express');


const { getAllPlanets } = require('./planets.controller')


const planetsRouter = express.Router();

// Serve planets at /v1/planets
planetsRouter.get('/planets', getAllPlanets)



module.exports = planetsRouter;