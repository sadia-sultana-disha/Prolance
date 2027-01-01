from django.db.models import Q
from rest_framework import viewsets, permissions
from .models import Project
from .serializers import ProjectSerializer
from rest_framework.decorators import action
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from .models import Proposal
from .serializers import ProposalSerializer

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

class ProposalViewSet(viewsets.ModelViewSet):
    serializer_class = ProposalSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        return Proposal.objects.filter(Q(freelancer=user) | Q(project__client=user))

    def check_own(self, proposal):
        if proposal.freelancer != self.request.user or proposal.status != "pending":
            raise PermissionDenied("Only your pending proposal can be changed")

    def perform_create(self, serializer):
        if self.request.user.role != "freelancer":
            raise PermissionDenied("Only freelancers can apply")
        serializer.save(freelancer=self.request.user)

    def perform_update(self, serializer):
        self.check_own(serializer.instance)
        serializer.save()

    def perform_destroy(self, instance):
        self.check_own(instance)
        instance.delete()

    @action(detail=True, methods=["post"])
    def decide(self, request, pk=None):
        proposal = self.get_object()
        project = proposal.project
        if project.client != request.user or proposal.status != "pending":
            raise PermissionDenied("Not allowed")
        if request.data.get("accept"):
            if project.status != "open":
                raise PermissionDenied("Project is closed")
            project.proposals.filter(status="pending").update(status="rejected")
            project.status = "closed"
            project.save()
            proposal.status = "accepted"
        else:
            proposal.status = "rejected"
        proposal.save()
        return Response({"status": proposal.status})