// After
const { planets } = require('../../models/planets.model')

function getAllPlanets(req, res) {
    // Shape data for the frontend which expects { keplerName }
    const formatted = planets.map((p) => ({ keplerName: p.kepler_name }));
    return res.status(200).json(formatted);
}

module.exports = {
    getAllPlanets,
}