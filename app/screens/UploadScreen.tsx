import React, { useState } from 'react';
import { View, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Title } from '../components/ui/typography';
import { TextInputField } from '../components/ui/input/TextInputField';
import { UploadAreaWithList, UploadedFile } from '../components/uploadArea/UploadArea';
import { Button } from '../components/ui/button/Button';

export default function UploadScreen() {
  const router = useRouter();
  const [chatName, setChatName] = useState('');
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [chatNameError, setChatNameError] = useState('');

  const validateForm = () => {
    let isValid = true;

    // Validate chat name
    if (!chatName.trim()) {
      setChatNameError('Nome do chat é obrigatório');
      isValid = false;
    } else {
      setChatNameError('');
    }

    // Validate files
    if (files.length === 0) {
      Alert.alert('Erro', 'É obrigatório fazer pelo menos um upload para iniciar o chat');
      isValid = false;
    }

    return isValid;
  };

  const handleCancel = () => {
    router.back(); // Volta para a tela de pastas
  };

  const handleStartChat = () => {
    if (validateForm()) {
      // Aqui você pode implementar a lógica para iniciar o chat
      console.log('Iniciando chat:', { chatName: chatName.trim(), files });
      // Por exemplo: router.push(`/chat/${chatName.trim()}`);
      Alert.alert('Sucesso', 'Chat iniciado com sucesso!');
    }
  };

  const isFormValid = chatName.trim() && files.length > 0;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4 py-6">
        <Title size="lg" weight="bold" className="text-center mb-8 text-gray-800">
          Criar Novo Chat
        </Title>

        <View className="mb-6">
          <TextInputField
            label="Nome do Chat *"
            placeholder="Digite o nome do chat"
            value={chatName}
            onChangeText={setChatName}
            error={chatNameError}
            className="mb-4"
          />
        </View>

        <View className="mb-8">
          <Title size="md" weight="medium" className="mb-2 text-gray-700">
            Arquivos *
          </Title>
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
      </ScrollView>
    </SafeAreaView>
  );
}

