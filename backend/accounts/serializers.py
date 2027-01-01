from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers
from .models import User, Profile

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password])
    role = serializers.ChoiceField(choices=["client", "freelancer"])

    class Meta:
        model = User
        fields = ["username", "email", "password", "role"]

    def create(self, data):
        return User.objects.create_user(**data)

class ProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source="user.username", read_only=True)
    role = serializers.CharField(source="user.role", read_only=True)

    class Meta:
        model = Profile
        fields = ["username", "role", "bio", "skills", "hourly_rate",
                  "portfolio_link", "company_name"]