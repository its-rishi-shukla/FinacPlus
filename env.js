const UI_ENV = require('./UI.env');
const API_ENV = require('./API.env');

const envType = process.env.ENV ? process.env.ENV.toLowerCase() : 'all';

let exportedEnv = {};

if (envType === 'api') {
  console.log('Loading API specific Environment data...');
  exportedEnv = API_ENV;
} else if (envType === 'ui') {
  console.log('Loading UI specific Environment data...');
  exportedEnv = UI_ENV;
} else {
  console.log('Loading All Environments data (Default)...');
  exportedEnv = { ...UI_ENV, ...API_ENV };
}

module.exports = exportedEnv;
