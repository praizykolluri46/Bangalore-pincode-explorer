import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
    const [pincode, setPincode] = useState('');
    const [areas, setAreas] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const searchPincode = async () => {
        if (pincode.length !== 6) {
            setError('Enter valid 6 digit pincode');
            setAreas([]);
            return;
        }

        try {
            setLoading(true);
            setError('');

            const response = await axios.get(
                `http://localhost:5000/api/pincode/${pincode}`
            );

            setAreas(response.data);
        } catch (err) {
            setError('Pincode not found');
            setAreas([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="card">
                <h1>Bangalore Pincode Explorer</h1>

                <div className="search-box">
                    <input
                        type="text"
                        placeholder="Enter Bangalore Pincode"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                    />

                    <button onClick={searchPincode}>
                        Search
                    </button>
                </div>

                {loading && <p>Loading...</p>}

                {error && <p className="error">{error}</p>}

                {areas.length > 0 && (
                    <div className="results">
                        <h2>Area Details</h2>

                        {areas.map((area, index) => (
                            <div className="area-card" key={index}>
                                <p><strong>Area:</strong> {area.Name}</p>
                                <p><strong>District:</strong> {area.District}</p>
                                <p><strong>State:</strong> {area.State}</p>
                                <p><strong>Branch Type:</strong> {area.BranchType}</p>
                                <p><strong>Delivery Status:</strong> {area.DeliveryStatus}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;
