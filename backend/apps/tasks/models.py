
class Task(models.Model):
    title = models.CharField(max_length=255)
    # minimal fields...
    pass

class TaskComment(models.Model):
    task = models.ForeignKey(Task, on_delete=models.CASCADE)
    # minimal fields...
    pass
