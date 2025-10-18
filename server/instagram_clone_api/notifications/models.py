import uuid
from django.db import models
from users.models import User
from posts.models import Post
from comments.models import Comment

class Notification(models.Model):
    NOTIFICATION_TYPES = [
        ("follow_request", "Follow Request"),
        ("follow", "Follow"),
        ("like", "Like"),
        ("comment", "Comment")
    ]
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    from_user = models.ForeignKey(User, related_name="notifications_sent", on_delete=models.CASCADE)
    to_user = models.ForeignKey(User, related_name="notifications_received", on_delete=models.CASCADE)
    post = models.ForeignKey(Post, on_delete=models.CASCADE, null=True, blank=True)
    comment = models.ForeignKey(Comment, on_delete=models.CASCADE, null=True, blank=True)
    notification_type = models.CharField(max_length=50, choices=NOTIFICATION_TYPES)
    
    object_id = models.UUIDField(null=True, blank=True)
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
