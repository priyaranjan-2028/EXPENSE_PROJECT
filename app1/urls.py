from django.contrib import admin
from django.urls import path,include
from app1 import views

urlpatterns = [
    
    path('',views.login, name = 'login'),
    path("register/",views.register, name = 'register'),
    path("profile/",views.profile, name = 'profile'),
    path("monthly_report/",views.monthly_report, name = 'monthly_report'),
    path("export/",views.export, name = 'export'),
    path("expenses/",views.expenses, name = 'expenses'),
    path("edit_expense/",views.edit_expense, name = 'edit_expense'),
    path("dashboard/",views.dashboard, name = 'dashboard'),
    path("categories/",views.categories, name = 'categories'),
    path("budget/",views.budget, name = 'budget'),
    path("/add_expense/",views.add_expense, name = 'add_expense'),
    path("analytics/",views.analytics, name = 'analytics'),
    
    

    


]