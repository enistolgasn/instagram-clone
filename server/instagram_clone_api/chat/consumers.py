import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async

class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        user = self.scope.get("user")

        if not user or not user.is_authenticated:
            print("WebSocket için kimlik doğrulama başarısız. Bağlantı kapatılıyor.")
            await self.close()
            return

        self.user = user
        self.conversation_id = self.scope['url_route']['kwargs']['conversation_id']

        if not self.conversation_id:
            print("Conversation ID bulunamadı. Bağlantı kapatılıyor.")
            await self.close()
            return

        self.room_group_name = f"chat_{self.conversation_id}"

        await self.channel_layer.group_add(self.room_group_name, self.channel_name)
        await self.accept()

    async def disconnect(self, close_code):
        if hasattr(self, "room_group_name"):
            await self.channel_layer.group_discard(self.room_group_name, self.channel_name)

    async def receive(self, text_data):
        data = json.loads(text_data)
        message = data['message']
        sender_id = self.scope["user"].id

        saved_message = await self.save_message(self.conversation_id, sender_id, message)

        await self.channel_layer.group_send(self.room_group_name, {
            "type": "chat_message",
            "message": message,
            "sender_id": sender_id,
            "createdAt": saved_message.created_at.isoformat()
        })

    async def chat_message(self, event):
        await self.send(text_data=json.dumps({
            "message": event["message"],
            "sender_id": str(event["sender_id"]),
            "createdAt": event["createdAt"]
        }))

    @database_sync_to_async
    def save_message(self, conversation_id, sender_id, message):
        from chat.models import Conversation, Message
        from users.models import User

        conversation = Conversation.objects.get(id=conversation_id)
        sender = User.objects.get(id=sender_id)

        return Message.objects.create(conversation=conversation, sender=sender, content=message)