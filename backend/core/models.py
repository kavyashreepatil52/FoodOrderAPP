from decimal import Decimal
from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    ROLES = [("customer", "Customer"), ("kitchen", "Kitchen Staff"), ("admin", "Admin")]
    role = models.CharField(max_length=10, choices=ROLES, default="customer")
    phone = models.CharField(max_length=15, blank=True)

class Category(models.Model):
    name = models.CharField(max_length=60, unique=True)
    emoji = models.CharField(max_length=8, default="🍽️")
    image_url = models.URLField(blank=True)
    def __str__(self): return self.name

class Dish(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name="dishes")
    name = models.CharField(max_length=120)
    description = models.TextField(blank=True)
    price = models.DecimalField(max_digits=8, decimal_places=2)
    image_url = models.URLField(blank=True)
    is_veg = models.BooleanField(default=True)
    prep_time = models.PositiveIntegerField(default=15)
    spice = models.CharField(max_length=12, default="Medium")
    available = models.BooleanField(default=True)
    stock = models.PositiveIntegerField(default=100)
    discount = models.PositiveIntegerField(default=0)
    offer_ends = models.DateTimeField(null=True, blank=True)
    class Meta:
        indexes = [models.Index(fields=["category", "available"]), models.Index(fields=["name"])]
    @property
    def final_price(self):
        return (self.price * (100 - self.discount) / Decimal(100)).quantize(Decimal("0.01"))
    def __str__(self): return self.name

class Order(models.Model):
    STATUS = [("placed", "Placed"), ("preparing", "Preparing"), ("ready", "Ready"), ("delivered", "Delivered")]
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="orders")
    table = models.CharField(max_length=10, default="T-01")
    status = models.CharField(max_length=10, choices=STATUS, default="placed")
    payment = models.CharField(max_length=10, default="cash")
    total = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    note = models.CharField(max_length=200, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    class Meta:
        ordering = ["-created_at"]
        indexes = [models.Index(fields=["status"]), models.Index(fields=["user", "-created_at"]), models.Index(fields=["created_at"])]

class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="items")
    dish = models.ForeignKey(Dish, on_delete=models.SET_NULL, null=True)
    name = models.CharField(max_length=120)
    price = models.DecimalField(max_digits=8, decimal_places=2)
    qty = models.PositiveIntegerField(default=1)

class Notification(models.Model):   # workflow notifications: role-wide (kitchen) or for one user (customer)
    user = models.ForeignKey(User, null=True, blank=True, on_delete=models.CASCADE)
    role = models.CharField(max_length=10, blank=True)
    message = models.CharField(max_length=200)
    created_at = models.DateTimeField(auto_now_add=True)
    class Meta: indexes = [models.Index(fields=["role"]), models.Index(fields=["user"])]
