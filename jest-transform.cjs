const tsJest = require('ts-jest').default.createTransformer({ tsconfig: require.resolve('./tsconfig.app.json') });
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env.test') });
const getEnvVars = () => ({ VITE_TITLE: process.env.VITE_TITLE || '', VITE_API_URL: process.env.VITE_API_URL || '', VITE_MY_MODE: process.env.VITE_MY_MODE || '' });
module.exports = { process: (src, f, c, o) => { const envVars = getEnvVars(); const envObject = `{ VITE_TITLE: '${envVars.VITE_TITLE}', VITE_API_URL: '${envVars.VITE_API_URL}', VITE_MY_MODE: '${envVars.VITE_MY_MODE}' }`; return tsJest.process(src.replace(/import\.meta\.env(?!\.)/g, envObject).replace(/import\.meta\.env\.VITE_TITLE/g, `'${envVars.VITE_TITLE}'`).replace(/import\.meta\.env\.VITE_API_URL/g, `'${envVars.VITE_API_URL}'`).replace(/import\.meta\.env\.VITE_MY_MODE/g, `'${envVars.VITE_MY_MODE}'`), f, c, o); }, getCacheKey: tsJest.getCacheKey };

