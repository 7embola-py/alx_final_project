from django.core.management.base import BaseCommand
from tracker.models import Cryptocurrency
from tracker.utils import fetch_crypto_data

class Command(BaseCommand):
    help = 'Populates the database with cryptocurrency data from CoinGecko'

    def handle(self, *args, **kwargs):
        self.stdout.write("Fetching data from CoinGecko...")
        data = fetch_crypto_data()

        if not data:
            self.stdout.write(self.style.ERROR("Failed to fetch data or no data returned."))
            return

        count = 0
        for item in data:
            # CoinGecko API returns: id, symbol, name, image, current_price, etc.
            obj, created = Cryptocurrency.objects.update_or_create(
                coingecko_id=item['id'],
                defaults={
                    'symbol': item['symbol'],
                    'name': item['name'],
                    'image': item['image'],
                    'current_price': item['current_price']
                }
            )
            count += 1
        
        self.stdout.write(self.style.SUCCESS(f"Successfully populated/updated {count} cryptocurrencies."))
