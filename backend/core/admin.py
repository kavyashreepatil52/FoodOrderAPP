from django.contrib import admin
from .models import *
for m in (User, Category, Dish, Order, OrderItem, Notification): admin.site.register(m)
