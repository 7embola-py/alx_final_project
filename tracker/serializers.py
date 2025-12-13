# tracker/serializers.py
from rest_framework import serializers
from .models import Cryptocurrency, Favorite
from django.contrib.auth.models import User

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password']
        )
        return user

class CoinSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cryptocurrency
        fields = '__all__'

class FavoriteSerializer(serializers.ModelSerializer):
    coin_data = CoinSerializer(source='coin', read_only=True) # Nested data

    class Meta:
        model = Favorite
        fields = ['id', 'user', 'coin', 'coin_data', 'added_at']
        read_only_fields = ['user'] # User is set in the view