from rest_framework.views import APIView
from rest_framework.response import Response
from chatbot.rag.pipeline import run_legal_rag_pipeline
from .models import Conversation, Message

class ChatbotQueryView(APIView):
    def post(self, request):
        query = request.data.get('query', '')
        conversation_id = request.data.get('conversation_id')
        
        if not query:
            return Response({'error': 'No query provided'}, status=400)
            
        conversation = None
        if conversation_id:
            conversation = Conversation.objects.filter(id=conversation_id).first()
        if not conversation:
            conversation = Conversation.objects.create()

        Message.objects.create(conversation=conversation, role='user', content=query)
        
        history = [
            {"role": msg.role, "content": msg.content}
            for msg in conversation.messages.all().order_by('created_at')
        ]
        
        result = run_legal_rag_pipeline(text=query, conversation_history=history)
        
        assistant_msg = Message.objects.create(
            conversation=conversation, 
            role='assistant', 
            content=result['answer'],
            sources=result.get('sources', [])
        )
        
        return Response({
            'answer': result['answer'],
            'sources': result.get('sources', []),
            'conversation_id': conversation.id
        })
