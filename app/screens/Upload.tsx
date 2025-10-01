import { View } from 'react-native';
import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { Header } from 'components/ui/header/Header';
import { Button } from '../components/ui/button/Button';
import { TextInputField } from '../components/ui/form/TextInputField';
import { DefaultBackground } from 'components/background/DefaultBackground';
import { UploadAreaWithList, UploadedFile } from '../components/ui/upload/UploadArea';
import { useUserStore } from 'store/database/UserStore';
import { useChatStore } from 'store/database/ChatStore';
import { UploadService } from '../services/UploadService';
import { databaseService } from '../database/services/DatabaseService';

type RootStackParamList = {
	Onboarding: undefined;
	Upload: undefined;
	Chat: undefined;
};

export default function Upload() {
	const router = useNavigation<StackNavigationProp<RootStackParamList>>();
	const [chatName, setChatName] = useState('');
	const [files, setFiles] = useState<UploadedFile[]>([]);
	const [isFormValid, setIsFormValid] = useState(false);
	const [isUploading, setIsUploading] = useState(false);

	const { currentUser } = useUserStore();
	const { createChat, setCurrentChat } = useChatStore();

	useEffect(() => {
		let isValid = true;

		if (!chatName.trim()) {
			isValid = false;
		}

		if (files.length === 0) {
			isValid = false;
		}

		setIsFormValid(isValid);
	}, [chatName, files]);

	const handleCancel = () => {
		router.goBack();
	};

	const handleStartChat = async () => {
		if (!isFormValid || !currentUser || isUploading) {
			return;
		}

		setIsUploading(true);

		try {
			//USAR PASTA DEFAULT NESSE PRIMEIRO MOMENTO QUE AINDA NÃO TEMOS PASTAS
			const defaultFolder = await databaseService.folders.getOrCreateDefault(
				currentUser.id
			);

			if (!defaultFolder) {
				return;
			}

			const newChat = await createChat({
				title: chatName,
				folderId: defaultFolder.id,
			});

			if (!newChat) {
				return;
			}

			//MOCK
			const uploadResponse = await UploadService.uploadFiles({
				files,
				userId: currentUser.id,
			});

			await databaseService.messages.create({
				sender: 'ai',
				content: uploadResponse.responseText,
				chatId: newChat.id,
			});

			//SETA O CHAT
			await setCurrentChat(newChat.id);
			router.navigate('Chat');
		} catch (error) {
			console.log(error);
		} finally {
			setIsUploading(false);
		}
	};

	return (
		<DefaultBackground>
			<View className="flex-1 px-4 py-6">
				<Header
					title="Criar Novo Chat"
					className="mb-8 text-center text-gray-800"
				/>

				<View className="mb-6">
					<TextInputField
						placeholder="Nome do chat"
						value={chatName}
						onChange={setChatName}
						className="mb-4"
					/>
				</View>

				<View className="mb-8 flex-grow">
					<UploadAreaWithList
						files={files}
						onFilesChange={setFiles}
						style={{ margin: 0 }}
					/>
				</View>

				<View className="mt-6 flex-row gap-4">
					<View className="flex-1">
						<Button
							size="md"
							variant="secondary"
							radius={8}
							onPress={handleCancel}>
							Cancelar
						</Button>
					</View>
					<View className="flex-1">
						<Button
							size="md"
							variant="primary"
							radius={8}
							onPress={handleStartChat}
							disabled={!isFormValid || isUploading}>
							{isUploading
								? 'Processando...'
								: 'Iniciar Chat'}
						</Button>
					</View>
				</View>
			</View>
		</DefaultBackground>
	);
}
