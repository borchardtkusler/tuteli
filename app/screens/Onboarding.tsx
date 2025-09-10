import { Button } from 'components/ui/button/Button';
import { ArrowLeft, Book, ChevronRight, Gamepad2, MessageSquare } from 'lucide-react-native';
import { useState } from 'react';
import { View, Text, Image, ImageBackground, } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';	
import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';



const Logo = require('../assets/logo.png');
const Background = require('../assets/background-light.png');

interface Stepper {
	icon: React.ReactNode;
	title: string;
	description: string;
	button: React.ReactNode;
	
}
const Onboarding = () => {
	const navigation = useNavigation();
	const [currentStep, setCurrentStep] = useState(0);

	const handleNext = () => {
		if (currentStep < stepper.length - 1) {
			setCurrentStep(currentStep + 1);
		} else {
			// navigation.navigate('Home'); // Exemplo de navegação
			console.log('Onboarding finalizado');
		}
	};
	const handlePrevious = () => {
		if (currentStep > 0) {
			setCurrentStep(currentStep - 1);
		}
	};

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const stepper: Stepper[] = [
		{
			// Logo (png ou svg)
			icon: 
				<Image 
					source={Logo} 
					style={{ width: 171, height: 171, resizeMode: 'contain' }} 
				/>,
			title: 'Bem-vindo ao Tuteli!',
			description: 'Seu assistente de aprendizado personalizado.',
			button: (
				<Button 
					radius={8}
					size="lg"
					variant="primary"
					onPress={handleNext}>
					Começar
				</Button>
			),
		},
		{
			// Book icon
			icon: <Book size={128} strokeWidth={1.5} color="#3747b3ff" />,
			title: 'Transformamos seus materiais',
			description: 'Converta PDFs e imagens em conteúdo fácil de entender.',
			button: (
				<Button 
					radius={8}
					size="md"
					variant="primary"
					onPress={handleNext}>
					<View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
						<Text style={{ color: 'white', fontWeight: '600' }}>Próximo</Text>
						<ChevronRight size={20} color="white" />
					</View>
				</Button> 
			),
		},
		{
			// Videogame controller
			icon: <Gamepad2 size={128} strokeWidth={1.5} color="#3b82f6" />,
			title: 'Aprenda jogando',
			description:
				'Quizzes e jogos interativos para fixar o conhecimento de forma divertida.',
			button: (
				<Button 
					radius={8}
					size="md"
					variant="primary"
					onPress={handleNext}>
					<View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
						<Text style={{ color: 'white', fontWeight: '600' }}>Próximo</Text>
						<ChevronRight size={20} color="white" />
					</View>
				</Button>
			),
		},
		{
			// Chatbox
			icon: <MessageSquare size={60} strokeWidth={1.5} color="#3b82f6" />,
			title: 'Converse com a IA',
			description:
				'Nossa tutora virtual está sempre disponível para tirar dúvidas e ajudar você.',
			button: (
				<Button 
					radius={8}
					size="md"
					variant="primary"
					onPress={() => navigation.navigate('Home' as never)}>
					Vamos Conversar!
				</Button> 
			),
		},
	];

	const { icon, title, description, button } = stepper[currentStep];

	const renderPaginationDots = () => {
   		return (
      		<View style={styles.paginationContainer}>
       			 {stepper.map((_, index) => (
          		<View key={index} 
				style={[styles.dot, index === currentStep ? styles.activeDot : styles.inactiveDot]} />
        ))}
      </View>
    )
  }
  // GestureDetector para deslizar
		  const panGesture = Gesture.Pan()
    		.onEnd((event) => {
      			const { translationX } = event;
     			 if (translationX > 50) {
        			handlePrevious();
      } else if (translationX < -50) {
        	handleNext();
      }
});

  return (
    <ImageBackground source={Background} style={{ flex: 1 }} resizeMode="cover">
      <GestureDetector gesture={panGesture}>
        <View style={styles.container}>
          <View style={styles.content}>
            <View style={styles.iconContainer}>{icon}</View>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
            {currentStep > 0 && renderPaginationDots()}
            <View style={styles.buttonContainer}>{button}</View>
          </View>
        </View>
      </GestureDetector>
    </ImageBackground>
 
);
};

export default Onboarding;
