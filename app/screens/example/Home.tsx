import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInputField } from 'components/ui/form/TextInputField';
import { SendHorizontal } from 'lucide-react-native';

const Home = () => {
	const [name, setName] = useState('');

	return (
		<SafeAreaView className="flex-1 bg-gray-100">
			<TextInputField
				label="Nome"
				placeholder="Digite seu nome"
				value={name}
				onChange={setName}
				rounded
				icon={SendHorizontal}
				onIconPress={() => {
					setName('');
				}}
			/>
		</SafeAreaView>
	);
};

export default Home;
