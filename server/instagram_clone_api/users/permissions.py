from rest_framework.permissions import BasePermission

class CanViewProfile(BasePermission):
    def has_object_permission(self, request, view, obj):
        if not obj.is_private:
            return True
        
        if obj == request.user:
            return True
        
        return obj.followers.filter(follower=request.user).exists()