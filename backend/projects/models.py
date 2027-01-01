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