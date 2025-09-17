from django.shortcuts import render

# Create your views here.

def bonjour_view(request):
    return render(request, 'bonjour/home.html')
def construction(request):
    return render(request, 'bonjour/construction.html')