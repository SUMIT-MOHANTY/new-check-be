
# --- Added by CHECK 4 fix script ---
from django.db import models

class Team(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name

class TeamMember(models.Model):
    team = models.ForeignKey(Team, related_name='members', on_delete=models.CASCADE)
    user = models.ForeignKey('authentication.User', on_delete=models.CASCADE)
    role = models.CharField(max_length=50, default='member')

    def __str__(self):
        return f"{self.user} in {self.team}"

