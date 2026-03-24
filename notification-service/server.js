const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/notifications', (req, res) => {
    const { userId, message } = req.body;
    console.log(`[Notification Service] Sending mock email to User ${userId}: ${message}`);
    res.status(200).json({ success: true, message: 'Notification sent' });
});

const PORT = process.env.PORT || 5004;
app.listen(PORT, () => console.log(`Notification Service running on port ${PORT}`));
