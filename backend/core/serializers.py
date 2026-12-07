from django.db import transaction
from rest_framework import serializers
from .models import *

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email", "phone", "role", "password"]
        read_only_fields = ["role"]
        extra_kwargs = {"password": {"write_only": True, "min_length": 6}}
    def create(self, vd): return User.objects.create_user(role="customer", **vd)

class CategorySerializer(serializers.ModelSerializer):
    class Meta: model = Category; fields = "__all__"

class DishSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)
    final_price = serializers.DecimalField(max_digits=8, decimal_places=2, read_only=True)
    class Meta: model = Dish; fields = "__all__"

class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ["dish", "qty", "name", "price"]
        read_only_fields = ["name", "price"]

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)
    customer = serializers.CharField(source="user.username", read_only=True)
    class Meta:
        model = Order
        fields = ["id", "customer", "table", "status", "payment", "total", "note", "created_at", "items"]
        read_only_fields = ["status", "total"]
    def validate_items(self, v):
        if not v: raise serializers.ValidationError("Your order is empty.")
        return v
    def create(self, vd):
        items = vd.pop("items")
        with transaction.atomic():
            order = Order.objects.create(total=0, **vd)
            total = 0
            for it in items:
                d = Dish.objects.select_for_update().get(pk=it["dish"].pk)
                if not d.available or d.stock < it["qty"]:
                    raise serializers.ValidationError(f"{d.name} is not available right now.")
                d.stock -= it["qty"]; d.save(update_fields=["stock"])
                OrderItem.objects.create(order=order, dish=d, name=d.name, price=d.final_price, qty=it["qty"])
                total += d.final_price * it["qty"]
            order.total = total; order.save(update_fields=["total"])
            Notification.objects.create(role="kitchen", message=f"New order #{order.id} for table {order.table} (₹{total})")
        return order
