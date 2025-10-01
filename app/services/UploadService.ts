import { UploadedFile } from '../components/ui/upload/UploadArea';

export interface UploadResponse {
	responseText: string;
}

export interface UploadRequest {
	files: UploadedFile[];
	userId: string;
}

export class UploadService {
	private static readonly MOCK_DELAY = 2000; // 2 segundos para simular requisição

	/**
	 * Mock da requisição HTTP para upload de arquivos
	 * @param request - Dados do upload (files e userId)
	 * @returns Promise com responseText da IA
	 */
	static async uploadFiles(request: UploadRequest): Promise<UploadResponse> {
		// Simula delay de rede
		await new Promise(resolve => setTimeout(resolve, this.MOCK_DELAY));

		// Mock da resposta baseada nos arquivos enviados
		const fileNames = request.files.map(file => file.name).join(', ');

		const mockResponseText = `Olá! Analisei os arquivos que você enviou: ${fileNames}.`

		const response = {
			responseText: mockResponseText
		};

		return response;
	}
}
