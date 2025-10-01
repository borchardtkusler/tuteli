import { useState, useRef } from 'react';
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

type Message = {
	id: number;
	text: string;
	author: 'user' | 'chat';
};
import { useNavigation } from '@react-navigation/native';

const Chat = ({ route }: { route: { params: { chatName: string } } }) => {
  	const navigation = useNavigation();
  	const { chatName } = route.params;
	const scrollRef = useRef<ScrollView | null>(null);
	const [newMessage, setNewMessage] = useState('');
	const [messages, setMessages] = useState<Message[]>([]);

	const handleSend = (message : string) => {
		setMessages([
			...messages,
			{
				id: messages.length + 1,
				text: message,
				author: 'user',
			},
			{
				id: messages.length + 2,
				text: 'O processo de aprendizagem envolve diferentes etapas que estimulam a curiosidade e incentivam a reflexão sobre o conhecimento. Ao longo das atividades, os estudantes desenvolvem habilidades de análise, interpretação e comunicação, ampliando sua compreensão sobre temas diversos. A troca de ideias, seja em trabalhos em grupo ou em discussões orientadas, contribui para o desenvolvimento do pensamento crítico e da autonomia. Esse movimento contínuo de observação, questionamento e construção do saber torna-se fundamental para o crescimento pessoal e coletivo dentro do ambiente escolar.',
				author: 'chat',
			}
		]);

		setNewMessage('');

		setTimeout(() => {
			scrollRef.current?.scrollToEnd({ animated: true });
		}, 500);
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
				keyboardVerticalOffset={16}
			>
				<View className="flex-1 justify-between px-4">
					<View className="flex-1">
						<Header showBack title={chatName} className="my-4" />

						<ScrollView ref={scrollRef} className="flex-1" contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
							{messages.map((message) => message.author === "user" ? (
								<MessageBubble
									key={message.id}
									text={message.text}
								/>
							) : (
								<Body className="my-2" weight="regular" size="md" key={message.id}>
									{message.text}
								</Body>
							))}
						</ScrollView>
					</View>

					<View>
						<View className="absolute right-0 -top-16">
							<FAB
								size="medium"
								className="bg-[#A08794]"
								color="black"
								mode="elevated"
								icon={({ color, size }) => <Gamepad2 color={color} size={size} />}
								onPress={() => navigation.navigate('Quiz')}
							/>
						</View>
						<FlatList
							data={shortcuts}
							keyExtractor={(_, index) => index.toString()}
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
