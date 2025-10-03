import { useState, useRef, useEffect } from 'react';
import { FAB } from 'react-native-paper';
import { SendHorizontal, Gamepad2 } from 'lucide-react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { View, FlatList, ListRenderItem, KeyboardAvoidingView, Platform } from 'react-native';

import { Header } from 'components/ui/header/Header';
import { MessageBubble } from 'components/ui/chat/MessageBubble';
import { TextInputField } from 'components/ui/form/TextInputField';
import { DefaultBackground } from 'components/background/DefaultBackground';
import { ShortcutCard, ShortcutItem } from 'components/ui/chat/ShortcutCard';
import { Body } from 'components/ui/typography';
import { useNavigation } from '@react-navigation/native';
import { useChatStore } from 'store/database/ChatStore';
import { ChatService } from '../services/ChatService';
import { useUserStore } from 'store/database/UserStore';

const Chat = ({ route }: { route?: { params?: { chatName?: string } } }) => {
	const navigator = useNavigation();
	const scrollRef = useRef<ScrollView | null>(null);
	const [newMessage, setNewMessage] = useState('');
	const [isSending, setIsSending] = useState(false);
	const { currentUser } = useUserStore();

	const {
		currentChat,
		currentChatMessages,
		createMessage,
		refreshCurrentChat,
		getAIMessagesContext,
	} = useChatStore();

	useEffect(() => {
		if (currentChat) {
			refreshCurrentChat();
		}
	}, [currentChat, refreshCurrentChat]);

	const handleSend = async (message: string) => {
		if (!message.trim() || !currentChat || isSending) {
			return;
		}

		setIsSending(true);

		try {
			await createMessage({
				sender: 'user',
				content: message,
				chatId: currentChat.id,
			});

			// Busca o contexto das mensagens da IA (primeira + últimas 4)
			const context = getAIMessagesContext();

			const aiResponse = await ChatService.sendMessage({
				message: message,
				context: context,
				userId: currentUser?.id || undefined,
			});

			await createMessage({
				sender: 'ai',
				content: aiResponse.responseText,
				chatId: currentChat.id,
			});

			setNewMessage('');

			// Scroll para o final
			setTimeout(() => {
				scrollRef.current?.scrollToEnd({ animated: true });
			}, 500);
		} catch (error) {
			console.error(error);
		} finally {
			setIsSending(false);
		}
	};

	const shortcuts: ShortcutItem[] = [
		{
			title: 'Resumo Simples',
			subtitle: 'Um resumo com linguagem simples do seu material',
			onPress: () => {
				handleSend('Resuma este material com uma linguagem simples');
			},
		},
		{
			title: 'Mapa Mental',
			subtitle: 'Um mapa mental personalizado baseado em seu material',
			onPress: () => {
				handleSend('Crie um mapa mental baseado neste material');
			},
		},
	];

	const renderItem: ListRenderItem<ShortcutItem> = ({ item }) => (
		<View className="mr-3">
			<ShortcutCard
				title={item.title}
				subtitle={item.subtitle}
				onPress={item.onPress}
			/>
		</View>
	);

	return (
		<DefaultBackground>
			<KeyboardAvoidingView
				behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
				className="flex-1"
				keyboardVerticalOffset={16}>
				<View className="flex-1 justify-between px-4">
					<View className="flex-1">
						<Header
							showBack
							title={currentChat?.title || 'Chat'}
							className="my-4"
						/>

						<ScrollView
							ref={scrollRef}
							className="flex-1"
							contentContainerStyle={{ flexGrow: 1 }}
							showsVerticalScrollIndicator={false}>
							{currentChatMessages
								.sort((a, b) => {
									const dateA =
										a.createdAt instanceof
										Date
											? a.createdAt
											: new Date(
													a.createdAt
												);
									const dateB =
										b.createdAt instanceof
										Date
											? b.createdAt
											: new Date(
													b.createdAt
												);
									return (
										dateA.getTime() -
										dateB.getTime()
									);
								})
								.map((message) =>
									message.sender ===
									'user' ? (
										<MessageBubble
											key={
												message.id
											}
											text={
												message.content
											}
										/>
									) : (
										<Body
											className="my-2"
											weight="regular"
											size="md"
											key={
												message.id
											}>
											{
												message.content
											}
										</Body>
									)
								)}
						</ScrollView>
					</View>

					<View>
						<View className="absolute -top-16 right-0">
							<FAB
								size="medium"
								className="bg-brown-100"
								color="black"
								mode="elevated"
								icon={({ color, size }) => (
									<Gamepad2
										color={color}
										size={size}
									/>
								)}
								onPress={() => {
									navigator.navigate(
										'Minigames'
									);
								}}
							/>
						</View>
						<FlatList
							data={shortcuts}
							keyExtractor={(_, index) =>
								index.toString()
							}
							renderItem={renderItem}
							horizontal
							showsHorizontalScrollIndicator={false}
							contentContainerStyle={{ padding: 16 }}
						/>

						<TextInputField
							value={newMessage}
							onChange={setNewMessage}
							placeholder="Fazer uma pergunta..."
							icon={SendHorizontal}
							onIconPress={() => handleSend(newMessage)}
							rounded
						/>
					</View>
				</View>
			</KeyboardAvoidingView>
		</DefaultBackground>
	);
};

export default Chat;
