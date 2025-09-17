from django.urls import path
from bonjour import views

urlpatterns = [
    path('', views.bonjour_view, name ='home'),
    path('', views.bonjour_view, name='construction'),
]