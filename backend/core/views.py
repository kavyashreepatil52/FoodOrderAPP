from django.db.models import Sum, Count, Q
from django.db.models.functions import TruncDate
from rest_framework import viewsets, generics, permissions as P
from rest_framework.decorators import api_view, permission_classes, action
from rest_framework.response import Response
from .models import *
from .serializers import *

def role_perm(*roles):
    class RP(P.BasePermission):
        def has_permission(self, r, v): return r.user.is_authenticated and r.user.role in roles
    return RP
IsStaff, IsAdmin = role_perm("kitchen", "admin"), role_perm("admin")
PUBLIC_READ = lambda view: [P.AllowAny()] if view.action in ("list", "retrieve") else [IsAdmin()]

class Register(generics.CreateAPIView):
    serializer_class = UserSerializer
    permission_classes = [P.AllowAny]

@api_view(["GET"])
def me(request): return Response(UserSerializer(request.user).data)

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    def get_permissions(self): return PUBLIC_READ(self)

class DishViewSet(viewsets.ModelViewSet):
    serializer_class = DishSerializer
    def get_permissions(self): return PUBLIC_READ(self)
    def get_queryset(self):
        qs, g = Dish.objects.select_related("category"), self.request.query_params
        if g.get("category"): qs = qs.filter(category_id=g["category"])
        if g.get("veg") in ("true", "false"): qs = qs.filter(is_veg=g["veg"] == "true")
        if g.get("offers") == "1": qs = qs.filter(discount__gt=0)
        if g.get("q"): qs = qs.filter(Q(name__icontains=g["q"]) | Q(description__icontains=g["q"]))
        return qs.order_by({"price_asc": "price", "price_desc": "-price"}.get(g.get("sort"), "id"))

class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer
    permission_classes = [P.IsAuthenticated]
    http_method_names = ["get", "post", "head", "options"]
    def get_queryset(self):
        qs = Order.objects.select_related("user").prefetch_related("items")
        if self.request.user.role == "customer": qs = qs.filter(user=self.request.user)
        s = self.request.query_params.get("status")
        return qs.filter(status__in=s.split(",")) if s else qs
    def perform_create(self, s): s.save(user=self.request.user)
    @action(detail=True, methods=["post"], permission_classes=[IsStaff])
    def set_status(self, request, pk=None):
        o, st = self.get_object(), request.data.get("status")
        if st not in dict(Order.STATUS): return Response({"detail": "Invalid status"}, status=400)
        o.status = st; o.save(update_fields=["status"])
        Notification.objects.create(user=o.user, message=f"Your order #{o.id} is now {st}")
        return Response(OrderSerializer(o).data)

@api_view(["GET"])
def notifications(request):
    roles = {request.user.role} | ({"kitchen"} if request.user.role == "admin" else set())
    qs = Notification.objects.filter(Q(user=request.user) | Q(user__isnull=True, role__in=roles)).order_by("-id")[:20]
    return Response([{"id": n.id, "message": n.message, "created_at": n.created_at} for n in qs])

@api_view(["GET"])
@permission_classes([IsAdmin])
def reports(request):
    days = (Order.objects.annotate(day=TruncDate("created_at")).values("day").annotate(sales=Sum("total"), orders=Count("id")).order_by("-day")[:7])
    top = OrderItem.objects.values("name").annotate(qty=Sum("qty")).order_by("-qty")[:5]
    return Response({"total_sales": Order.objects.aggregate(s=Sum("total"))["s"] or 0, "total_orders": Order.objects.count(),
        "pending": Order.objects.exclude(status="delivered").count(), "daily": list(days)[::-1], "top_dishes": list(top),
        "by_status": list(Order.objects.values("status").annotate(n=Count("id"))),
        "low_stock": list(Dish.objects.filter(stock__lte=10).values("id", "name", "stock"))})
