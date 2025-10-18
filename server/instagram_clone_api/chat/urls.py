from django.urls import path
from chat.views import MessageView, CreateOrGetConversationView, ConversationDetailView, UserConversationView

urlpatterns = [
    path("conversations/<uuid:conversation_id>", MessageView.as_view(), name="message_view"),
    path("conversations/<uuid:conversation_id>/detail", ConversationDetailView.as_view(), name="conversation_detail_view"),
    path("conversations", CreateOrGetConversationView.as_view(), name="create_or_get_conversation_view"),
    path("user_conversations", UserConversationView.as_view(), name="user_conversation_view")
]