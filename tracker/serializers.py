# tracker/serializers.py
from rest_framework import serializers
from .models import Cryptocurrency, Favorite

class CoinSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cryptocurrency
        fields = '__all__'

class FavoriteSerializer(serializers.ModelSerializer):
    coin_data = CoinSerializer(source='coin', read_only=True) # Nested data

    class Meta:
        model = Favorite
        fields = ['id', 'user', 'coin', 'coin_data', 'added_at']