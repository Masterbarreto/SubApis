const { Analytics } = require('@segment/analytics-node');
require('dotenv').config();

let analytics = {
  track: () => {} // Mock se não houver chave
};

if (process.env.SEGMENT_WRITE_KEY) {
  analytics = new Analytics({ writeKey: process.env.SEGMENT_WRITE_KEY });
}

module.exports = analytics;
