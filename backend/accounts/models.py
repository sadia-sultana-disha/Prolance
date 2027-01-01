from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    class Role(models.TextChoices):
        CLIENT = "client", "Client"
        FREELANCER = "freelancer", "Freelancer"
        ADMIN = "admin", "Admin"

    role = models.CharField(max_length=20, choices=Role.choices, default=Role.FREELANCER)


class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="profile")
    bio = models.TextField(blank=True)
    skills = models.CharField(max_length=500, blank=True)  # Python, Django, MySQL
    hourly_rate = models.DecimalField(max_digits=8, decimal_places=2, null=True, blank=True)
    portfolio_link = models.URLField(blank=True)
    company_name = models.CharField(max_length=100, blank=True)

    def __str__(self):
        return self.user.username
