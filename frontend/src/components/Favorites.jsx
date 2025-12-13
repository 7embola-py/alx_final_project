import { useState, useEffect } from 'react';
import axios from 'axios';

const Favorites = () => {
    const [favorites, setFavorites] = useState([]);
    const token = localStorage.getItem('token');

    useEffect(() => {
        fetchFavorites();
    }, []);

    const fetchFavorites = async () => {
        try {
            const res = await axios.get('http://127.0.0.1:8000/api/favorites/', {
                headers: { Authorization: `Token ${token}` }
            });
            setFavorites(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="container mx-auto p-4">
            <h2 className="text-3xl font-bold mb-6 text-center">My Favorites</h2>
            {favorites.length === 0 ? (
                <p className="text-center text-gray-400">No favorites yet.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favorites.map(fav => (
                        <div key={fav.id} className="bg-gray-800 p-4 rounded shadow-lg">
                            <div className="flex items-center mb-4">
                                <img src={fav.coin_data.image} alt={fav.coin_data.name} className="w-10 h-10 mr-3" />
                                <div>
                                    <h3 className="text-xl font-bold">{fav.coin_data.name}</h3>
                                    <p className="text-gray-400 capitalize">{fav.coin_data.symbol}</p>
                                </div>
                            </div>
                            <p className="text-2xl font-bold mb-4">${fav.coin_data.current_price}</p>
                            <p className="text-sm text-gray-500">Added on: {new Date(fav.added_at).toLocaleDateString()}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Favorites;
