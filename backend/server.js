const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get('/api/pincode/:pincode', async (req, res) => {
    try {
        const { pincode } = req.params;

        const response = await axios.get(
            `https://api.postalpincode.in/pincode/${pincode}`
        );

        const data = response.data[0];

        if (data.Status === 'Success') {
            res.json(data.PostOffice);
        } else {
            res.status(404).json({
                message: 'Invalid Pincode'
            });
        }
    } catch (error) {
        res.status(500).json({
            message: 'Server Error'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
