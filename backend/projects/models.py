from django.conf import settings
from django.db import models

class Project(models.Model):
    client = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="projects")
    title = models.CharField(max_length=150)
    description = models.TextField()
    category = models.CharField(max_length=50)
    budget_min = models.PositiveIntegerField()
    budget_max = models.PositiveIntegerField()
    deadline = models.DateField()
    skills = models.CharField(max_length=500)
    deliverables = models.TextField(blank=True)
    beginner_friendly = models.BooleanField(default=False)
    status = models.CharField(max_length=10, choices=[("open", "Open"), ("closed", "Closed")], default="open")
    created_at = models.DateTimeField(auto_now_add=True)

class Proposal(models.Model):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="proposals")
    freelancer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    description = models.TextField()
    price = models.PositiveIntegerField()
    days = models.PositiveIntegerField()
    status = models.CharField(max_length=10, default="pending")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [models.UniqueConstraint(fields=["project", "freelancer"], name="one_proposal")]