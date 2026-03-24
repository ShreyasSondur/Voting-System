const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const electionRoutes = require('./routes/electionRoutes');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/elections', electionRoutes);

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`Election Service running on port ${PORT}`));
