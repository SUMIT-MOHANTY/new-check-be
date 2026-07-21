
class TeamMemberList(generics.ListAPIView):
    """
    API endpoint that returns a list of all team members.
    """
    queryset = TeamMember.objects.all()
    serializer_class = TeamMemberSerializer
