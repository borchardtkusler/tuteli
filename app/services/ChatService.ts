export interface ChatResponse {
	responseText: string;
}

export interface ChatRequest {
	message: string;
	context: string[];
	userId?: string;
}

export class ChatService {
	/**
	 * Requisição HTTP para envio de mensagem e resposta da IA
	 * @param request - Dados da mensagem (message, context com contexto das últimas 5 mensagens da IA, userId)
	 * @returns Promise com responseText da IA
	 */
	static async sendMessage(request: ChatRequest): Promise<ChatResponse> {
		const url = `${process.env.EXPO_PUBLIC_API_URL}/api/chat/send_message`;
		const body = {
			userId: request.userId,
			message: request.message,
			context: request.context
		}

		console.log(body)

		const apiResponse = await fetch(url, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(body),
		});

		if (!apiResponse.ok) {
			throw new Error(`Chat failed with status ${apiResponse.status}`);
		}
		
		const content = await apiResponse.json();

		const response: ChatResponse = {
			responseText: content.data?.content || content.responseText || 'Mensagem processada com sucesso',
		};

		return response;
	}
}
