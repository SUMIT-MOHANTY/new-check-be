from django.db import models

class Project(models.Model):
    """
    Basic Project model.
    """
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.name
