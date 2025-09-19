import { View } from 'react-native';
import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import { Header } from 'components/ui/header/Header';
import { Button } from '../components/ui/button/Button';
import { TextInputField } from '../components/ui/form/TextInputField';
import { DefaultBackground } from 'components/background/DefaultBackground';
import { UploadAreaWithList, UploadedFile } from '../components/ui/upload/UploadArea';

export default function Upload() {
	const router = useNavigation();
	const [chatName, setChatName] = useState('');
	const [files, setFiles] = useState<UploadedFile[]>([]);
	const [isFormValid, setIsFormValid] = useState(false);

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

	const handleStartChat = () => {
		if (isFormValid) {
			router.navigate('Chat', { chatName });
		}
	};

	return (
		<DefaultBackground>
			<View className="flex-1 px-4 py-6">
				<Header title="Criar Novo Chat" className="text-center mb-8 text-gray-800" />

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

				<View className="flex-row gap-4 mt-6">
					<View className="flex-1">
						<Button
							size="md"
							variant="secondary"
							radius={8}
							onPress={handleCancel}
						>
							Cancelar
						</Button>
					</View>
					<View className="flex-1">
						<Button
							size="md"
							variant="primary"
							radius={8}
							onPress={handleStartChat}
							disabled={!isFormValid}
						>
							Iniciar Chat
						</Button>
					</View>
				</View>
			</View>
		</DefaultBackground>
	);
}

