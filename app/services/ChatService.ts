export interface ChatResponse {
	responseText: string;
}

export interface ChatRequest {
	message: string;
	content: string[]; 
	userId?: string;
}

export class ChatService {
	private static readonly MOCK_DELAY = 1500; // 1.5 segundos para simular requisição da IA

	/**
	 * Mock da requisição HTTP para envio de mensagem e resposta da IA
	 * @param request - Dados da mensagem (message, content com contexto das últimas 5 mensagens da IA, userId)
	 * @returns Promise com responseText da IA
	 */
	static async sendMessage(request: ChatRequest): Promise<ChatResponse> {
		// Simula delay de rede/processamento da IA
		await new Promise((resolve) => setTimeout(resolve, this.MOCK_DELAY));

		const mockResponses = [
			'Obrigado pela sua pergunta! Com base no material que você enviou, posso ajudá-lo de várias formas. Que tipo de ajuda você gostaria de receber?',
			'Entendi sua solicitação. Vou analisar o conteúdo e preparar uma resposta personalizada para você.',
			'Excelente pergunta! Baseado nos documentos fornecidos, posso criar um resumo detalhado ou explicar conceitos específicos.',
			'Perfeito! Vou processar sua solicitação e gerar o conteúdo que você precisa com base no material estudado.',
			'Ótima ideia! Posso ajudar você a compreender melhor esse tópico através de explicações práticas e exemplos.',
		];

		const randomResponse =
			mockResponses[Math.floor(Math.random() * mockResponses.length)];

		const response: ChatResponse = {
			responseText: randomResponse,
		};

		return response;
	}
}
