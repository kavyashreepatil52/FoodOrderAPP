from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView
from . import views
r = DefaultRouter()
r.register("categories", views.CategoryViewSet, basename="category")
r.register("dishes", views.DishViewSet, basename="dish")
r.register("orders", views.OrderViewSet, basename="order")
urlpatterns = [path("token/", TokenObtainPairView.as_view()), path("register/", views.Register.as_view()), path("me/", views.me),
    path("notifications/", views.notifications), path("reports/", views.reports), path("", include(r.urls))]
