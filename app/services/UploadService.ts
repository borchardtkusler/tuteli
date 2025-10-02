import { UploadedFile } from '../components/ui/upload/UploadArea';

export interface UploadResponse {
	responseText: string;
}

export interface UploadRequest {
	files: UploadedFile[];
	userId: string;
}

export class UploadService {
	/**
	 * Requisição HTTP para upload de arquivos
	 * @param request - Dados do upload (files e userId)
	 * @returns Promise com responseText da IA
	 */
	static async uploadFiles(request: UploadRequest): Promise<UploadResponse> {
		const url = `${process.env.EXPO_PUBLIC_API_URL}/api/chat/create`;

		const filesData = request.files.map(file => ({
			name: file.name,
			type: file.type,
			data: file.base64 || ""
		}));

		const body = {
			userId: request.userId,
			files: filesData
		}

		const apiResponse = await fetch(url, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(body),
		});

		if (!apiResponse.ok) {
			throw new Error(`Upload failed with status ${apiResponse.status}`);
		}

		const content = await apiResponse.json();

		const response: UploadResponse = {
			responseText: content.data?.content || content.responseText || 'Arquivo processado com sucesso',
		};

		return response;
	}
}
