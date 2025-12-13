"""
URL configuration for core project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
# core/urls.py
from django.contrib import admin
from django.urls import path
from tracker import views
from django.http import HttpResponse # <--- Add this

# Create a simple view function right here
def home(request):
    return HttpResponse("<h1>CryptoTracker Backend is Running! 🚀</h1>")

urlpatterns = [
    path('', home), # <--- Add this line for the empty path
    path('admin/', admin.site.urls),
    path('api/coins/', views.get_coins),
    path('api/favorites/', views.manage_favorites),
    path('api/auth/register/', views.RegisterView.as_view()),
    path('api/auth/login/', views.CustomLoginView.as_view()),
]