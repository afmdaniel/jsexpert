const https = require('https');

class Service {
  async makeRequest(url) {
    return new Promise((resolve, reject) => {
      https.get(url, (response) => {
        response.on('data', (data) => resolve(JSON.parse(data)));
        response.on('error', reject);
      });
    });
  }

  async getPlanets(url) {
    const planetData = await this.makeRequest(url);

    return {
      name: planetData.name,
      surfaceWater: planetData.surface_water,
      appearedIn: planetData.films.length
    };
  }
}

module.exports = Service;
