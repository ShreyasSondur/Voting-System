const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

dotenv.config();

const app = express();

// Use cors before proxies
app.use(cors({ origin: '*' }));

app.use('/api/users', (req, res, next) => { req.url = req.originalUrl; next(); }, createProxyMiddleware({ target: process.env.USER_SERVICE_URL, changeOrigin: true }));
app.use('/api/elections', (req, res, next) => { req.url = req.originalUrl; next(); }, createProxyMiddleware({ target: process.env.ELECTION_SERVICE_URL, changeOrigin: true }));
app.use('/api/votes', (req, res, next) => { req.url = req.originalUrl; next(); }, createProxyMiddleware({ target: process.env.VOTE_SERVICE_URL, changeOrigin: true }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API Gateway running on port ${PORT}`));
