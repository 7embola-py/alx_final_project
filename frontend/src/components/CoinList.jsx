import { useState, useEffect } from 'react';
import axios from 'axios';

const CoinList = () => {
    const [coins, setCoins] = useState([]);
    const token = localStorage.getItem('token');

    useEffect(() => {
        fetchCoins();
    }, []);

    const fetchCoins = async () => {
        try {
            const res = await axios.get('http://127.0.0.1:8000/api/coins/');
            setCoins(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const addToFavorites = async (coinId) => {
        if (!token) {
            alert('Please login to add favorites');
            return;
        }
        try {
            await axios.post('http://127.0.0.1:8000/api/favorites/', {
                coin_id: coinId
            }, {
                headers: { Authorization: `Token ${token}` }
            });
            alert('Added to favorites!');
        } catch (err) {
            console.error(err);
            alert('Failed to add favorite');
        }
    };

    return (
        <div className="container mx-auto p-4">
            <h2 className="text-3xl font-bold mb-6 text-center">Top 50 Cryptocurrencies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {coins.map(coin => (
                    <div key={coin.id} className="bg-gray-800 p-4 rounded shadow-lg hover:bg-gray-700 transition">
                        <div className="flex items-center mb-4">
                            <img src={coin.image} alt={coin.name} className="w-10 h-10 mr-3" />
                            <div>
                                <h3 className="text-xl font-bold">{coin.name}</h3>
                                <p className="text-gray-400 capitalize">{coin.symbol}</p>
                            </div>
                        </div>
                        <p className="text-2xl font-bold mb-4">${coin.current_price}</p>
                        <button
                            onClick={() => addToFavorites(coin.id)}
                            className="w-full bg-blue-500 py-2 rounded hover:bg-blue-600"
                        >
                            Add to Favorites
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CoinList;
