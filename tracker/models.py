# tracker/models.py
from django.db import models
from django.contrib.auth.models import User


class Cryptocurrency(models.Model):
    coingecko_id = models.CharField(max_length=50, unique=True)
    symbol = models.CharField(max_length=10)
    name = models.CharField(max_length=100)
    image = models.URLField(blank=True, null=True)
    current_price = models.DecimalField(max_digits=20, decimal_places=10, null=True)

    def __str__(self):
        return self.name


class Favorite(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='favorites')
    coin = models.ForeignKey(Cryptocurrency, on_delete=models.CASCADE)
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'coin')  # Prevent duplicates
