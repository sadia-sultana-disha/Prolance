from django.db.models import Q
from rest_framework import viewsets, permissions
from .models import Project
from .serializers import ProjectSerializer

class IsClientOwnerOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if not request.user.is_authenticated:
            return False
        return request.method in permissions.SAFE_METHODS or request.user.role == "client"

    def has_object_permission(self, request, view, obj):
        return request.method in permissions.SAFE_METHODS or obj.client == request.user

class ProjectViewSet(viewsets.ModelViewSet):
    serializer_class = ProjectSerializer
    permission_classes = [IsClientOwnerOrReadOnly]

    def get_queryset(self):
        qs = Project.objects.all().order_by("-created_at")
        p = self.request.query_params
        if p.get("search"):
            qs = qs.filter(Q(title__icontains=p["search"]) | Q(description__icontains=p["search"]))
        if p.get("category"):
            qs = qs.filter(category__icontains=p["category"])
        if p.get("skill"):
            qs = qs.filter(skills__icontains=p["skill"])
        if p.get("budget"):
            qs = qs.filter(budget_max__gte=p["budget"])
        if p.get("deadline"):
            qs = qs.filter(deadline__lte=p["deadline"])
        return qs

    def perform_create(self, serializer):
        serializer.save(client=self.request.user)