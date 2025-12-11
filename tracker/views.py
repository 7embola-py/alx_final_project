from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Cryptocurrency, Favorite
from .serializers import CoinSerializer, FavoriteSerializer
import requests


# 1. Public Endpoint: Get Coins (Fetch from DB or Proxy CoinGecko)
@api_view(['GET'])
def get_coins(request):
    coins = Cryptocurrency.objects.all()
    serializer = CoinSerializer(coins, many=True)
    return Response(serializer.data)


# 2. Protected Endpoint: Manage Favorites
@api_view(['GET', 'POST'])
def manage_favorites(request):
    # Note: Later we will use request.user. For now, we mock it or pass user_id manually
    if request.method == 'GET':
        favorites = Favorite.objects.all()
        serializer = FavoriteSerializer(favorites, many=True)
        return Response(serializer.data)

    if request.method == 'POST':
        serializer = FavoriteSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)