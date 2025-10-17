const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse');

// declare the array BEFORE using it
const habitablePlanets = [];

function isHabitablePlanet(planet) {
    return planet['koi_disposition'] === 'CONFIRMED' &&
        planet['koi_insol'] > 0.36 && planet['koi_insol'] < 1.11 &&
        planet['koi_prad'] < 1.6;
}

function loadPlanetsData() {
    return new Promise((resolve, reject) => {
        const filePath = path.join(__dirname, '..', '..', 'data', 'Kepler_data.csv');

        fs.createReadStream(filePath)
            .pipe(parse({
                comment: '#',
                columns: true,
            }))
            .on('data', (data) => {
                try {
                    if (isHabitablePlanet(data)) {
                        // avoid duplicates if necessary:
                        // if (!habitablePlanets.find(p => p.kepler_name === data.kepler_name)) { ... }
                        habitablePlanets.push(data);
                    }
                } catch (err) {
                    // handle parse-time errors but keep streaming
                    console.error('Error processing row', err);
                }
            })
            .on('error', (err) => {
                console.error('Error reading CSV:', err);
                reject(err); // reject the promise on error
            })
            .on('end', () => {
                console.log(habitablePlanets.map((planet) => planet.kepler_name));
                console.log(`${habitablePlanets.length} habitable planets found!`);
                resolve(); // resolve when done
            });
    });
} // src/models/planets.model.js
module.exports = {
    loadPlanetsData,
    planets: habitablePlanets, // This line is correct
};