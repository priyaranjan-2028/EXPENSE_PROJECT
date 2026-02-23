from django.shortcuts import render
from app1 import views

# Create your views here.
def login(request):
    return render(request, 'login.html')
def register(request):
    return render(request, 'register.html')
def profile(request):
    return render(request, 'profile.html')
def monthly_report(request):
    return render(request, 'monthly_report.html')
def export(request):
    return render(request, 'export.html')
def expenses(request):
    return render(request, 'expenses.html')
def edit_expense(request):
    return render(request, 'edit_expense.html')
def dashboard(request):
    return render(request, 'dashboard.html')
def categories(request):
    return render(request, 'categories.html')
def budget(request):
    return render(request, 'budget.html')
def analytics(request):
    return render(request, 'analytics.html')
def add_expense(request):
    return render(request, 'add_expense.html')