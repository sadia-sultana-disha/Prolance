from rest_framework import serializers
from .models import Project, Proposal
from .matching import match_skills

class ProjectSerializer(serializers.ModelSerializer):
    client_name = serializers.CharField(source="client.username", read_only=True)

    class Meta:
        model = Project
        fields = "__all__"
        read_only_fields = ["client"]

    match = serializers.SerializerMethodField()

    def get_match(self, obj):
        user = self.context["request"].user
        return match_skills(obj, user) if user.role == "freelancer" else None

class ProposalSerializer(serializers.ModelSerializer):
    freelancer_name = serializers.CharField(source="freelancer.username", read_only=True)
    project_title = serializers.CharField(source="project.title", read_only=True)
    match = serializers.SerializerMethodField()

    class Meta:
        model = Proposal
        fields = "__all__"
        read_only_fields = ["freelancer", "status"]

    def get_match(self, obj):
        return match_skills(obj.project, obj.freelancer)

    def validate(self, data):
        if self.instance:
            data.pop("project", None)
            return data
        user = self.context["request"].user
        if data["project"].status != "open":
            raise serializers.ValidationError("Project is closed")
        if Proposal.objects.filter(project=data["project"], freelancer=user).exists():
            raise serializers.ValidationError("You already applied")
        return data