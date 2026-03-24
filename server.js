require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3012;

// Middleware Configuration
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Serves the Stealth Emerald frontend

// 1. Establish Secure MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('🟢 [SYSTEM_SECURED] MongoDB Neural Link Established'))
    .catch((err) => console.error('🔴 [CRITICAL_FAULT] Database Connection Refused:', err));

// 2. Define the Data Blueprint (Schema)
const contactSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
});

// 3. Compile the Model
const Transmission = mongoose.model('Transmission', contactSchema);

// API Route: Process incoming payloads
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, message } = req.body;
        
        console.log(`⚡ [KINETIC_CORE] Parsing new payload from USER_ID: ${name}`);

        // 4. Save directly to the cloud vault
        const newRecord = new Transmission({ name, email, message });
        await newRecord.save();

        res.status(200).json({ success: true });

    } catch (error) {
        console.error('⚠️ [SYSTEM_ERROR] Payload execution failed:', error);
        res.status(500).json({ success: false });
    }
});

// Boot Sequence
app.listen(PORT, () => {
    console.log(`=============================================`);
    console.log(`  EDWIN ROY - KINETIC ARCHITECTURE ONLINE    `);
    console.log(`  OPERATING PORT: ${PORT}                    `);
    console.log(`  LOCAL NODE: http://localhost:${PORT}       `);
    console.log(`=============================================`);
});