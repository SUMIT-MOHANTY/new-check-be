
class TaskFilter(django_filters.FilterSet):
    class Meta:
        model = Task
        fields = '__all__'
