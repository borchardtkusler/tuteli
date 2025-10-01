import { useState } from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { 
    Book, 
    ImageIcon,
    MessageSquare,
    Gamepad2
} from 'lucide-react-native';
import { TextInputField } from 'components/ui/form/TextInputField';
import { Button } from 'components/ui/button/Button';
import { Body, Title } from 'components/ui/typography';
import { DefaultBackground } from 'components/background/DefaultBackground';
import { Checkbox } from 'components/ui/checkbox/Checkbox';
import { useUserStore } from 'store/database/UserStore';
import { CreateUserData } from 'database/models/User';
import { DifficultyIds, DifficultyNames, DifficultyId, LearningStyleIds, LearningStyleId, LearningStyleNames } from "../types";

interface Stepper {
    title: React.ReactNode;
    description: React.ReactNode;
    body: React.ReactNode;
    button: React.ReactNode;
}


interface BodyCadastroProps {
    name: string;
    setName: (name: string) => void;
    age: string;
    setAge: (age: string) => void;
}

const BodyCadastro = ({ name, setName, age, setAge }: BodyCadastroProps) => {
    const handleAgeChange = (text: string) => {
        const numbersOnly = text.replace(/[^0-9]/g, '');
        
        if (numbersOnly.length <= 3) {
            const ageValue = parseInt(numbersOnly, 10);
            if (numbersOnly === '' || (ageValue >= 1 && ageValue <= 120)) {
                setAge(numbersOnly);
            }
        }
    };

    return (
        <View className="w-full flex flex-col gap-3">
            <Title size="sm" weight="semibold" className="text-left">
                Nome
            </Title>
            <TextInputField
                placeholder="Digite seu nome"
                className="w-full rounded-sm border border-gray-300 mb-3" 
                value={name} 
                onChange={setName} 
            />
            <Title size="sm" weight="semibold" className="text-left">
                Idade
            </Title>
            <TextInputField
                placeholder="Digite sua idade"
                keyboardType="numeric"
                className="w-full rounded-lg border border-gray-300" 
                value={age} 
                onChange={handleAgeChange}
            />
        </View>
    );
};

interface BodyDificuldadesProps {
    selected: DifficultyId[];
    setSelected: (difficulties: DifficultyId[]) => void;
}

const BodyDificuldades = ({ selected, setSelected }: BodyDificuldadesProps) => {
    const toggle = (id: DifficultyId, checked: boolean) => {
        if (checked) {
            setSelected([...selected, id]);
        } else {
            setSelected(selected.filter(difficultyId => difficultyId !== id));
        }
    };
    const difficulties = Object.entries(DifficultyIds);
    return (
        <View className="flex flex-col gap-5 w-full">
            {difficulties.map(([key, id]) => (
                <Checkbox
                    key={id}
                    size="lg"
                    label={DifficultyNames[key as keyof typeof DifficultyNames]}
                    checked={selected.includes(id)}
                    onChange={(checked) => toggle(id, checked)}
                    className="w-full"
                />
            ))}
        </View>
    );
};

interface BodyAprendizadoProps {
    selected: LearningStyleId | null;
    setSelected: (learningStyle: LearningStyleId | null) => void;
}

const BodyAprendizado = ({ selected, setSelected }: BodyAprendizadoProps) => {
    const toggle = (id: LearningStyleId, checked: boolean) => {
        if (checked) {
            setSelected(id);
        } else {
            setSelected(null);
        }
    };
    
    const getLearningStyleIcon = (key: string) => {
        const iconMap = {
            'VISUAL': <ImageIcon size={18} />,
            'AUDITORY': <MessageSquare size={18} />,
            'READING': <Book size={18} />,
            'KINESTHETIC': <Gamepad2 size={18} />,
        };
        return iconMap[key as keyof typeof iconMap];
    };
    
    const learningStyles = Object.entries(LearningStyleIds);
    return (
        <View className="flex flex-col gap-5 w-full">
            {learningStyles.map(([key, id]) => (
                <Checkbox
                    key={id}
                    size="lg"
                    label={LearningStyleNames[key as keyof typeof LearningStyleNames]}
                    checked={selected === id}
                    onChange={(checked) => toggle(id, checked)}
                    className="w-full"
                    icon={getLearningStyleIcon(key)}
                />
            ))}
        </View>
    );
};

const Register = () => {
    const navigation = useNavigation();
    const [currentStep, setCurrentStep] = useState(0);
    const { createUser, setCurrentUser, loading } = useUserStore();
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [selectedDifficulties, setSelectedDifficulties] = useState<DifficultyId[]>([]);
    const [selectedLearningStyle, setSelectedLearningStyle] = useState<LearningStyleId | null>(null);

    const handleNext = () => {
        if (currentStep < stepper.length - 1) setCurrentStep((s) => s + 1);
    };

    // Função para gerar ID único
    const generateUserId = () => {
        return `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    };

    const handleFinish = async () => {
        try {
            const userData: CreateUserData = {
                id: generateUserId(),
                name: name.trim() || 'Usuário',
                age: Number(age) || 18,
                difficulties: selectedDifficulties,
                learningStyle: selectedLearningStyle || undefined,
            };

            const user = await createUser(userData);
            if (user) {
                setCurrentUser(user);
                console.log('User created successfully:', user);
                navigation.navigate('Upload' as never);
            }
        } catch (error) {
            console.error('Error creating user:', error);
        }
    };

    const stepper: Stepper[] = [
        {
            title: (
                <Title size="lg" weight="bold" className="text-center">
                    Vamos nos conhecer!
                </Title>
            ),
            description: (
                <Body size="lg" weight="regular" className="text-center">
                    Primeiro, algumas informações básicas.
                </Body>
            ),
            body: (
                <BodyCadastro 
                    name={name}
                    setName={setName}
                    age={age}
                    setAge={setAge}
                />
            ),
            button: (
                <View className="flex flex-col gap-3">
                    <Button radius={8} size="lg" variant="primary" onPress={handleNext}>
                        Continuar
                    </Button>
                </View>
            ),
        },
        {
            title: (
                <Title size="lg" weight="bold" className="text-center">
                    Qual sua principal dificuldade?
                </Title>
            ),
            description: (
                <Body size="lg" weight="regular" className="text-center">
                    Selecione uma ou mais opções que você gostaria de melhorar.
                </Body>
            ),
            body: (
                <BodyDificuldades 
                    selected={selectedDifficulties}
                    setSelected={setSelectedDifficulties}
                />
            ),
            button: (
                <Button radius={8} size="lg" variant="primary" onPress={handleNext}>
                    Continuar
                </Button>
            ),
        },
        {
            title: (
                <Title size="lg" weight="bold" className="text-center">
                    Como você aprende melhor?
                </Title>
            ),
            description: (
                <Body size="lg" weight="regular" className="text-center">
                    Selecione sua preferência principal.
                </Body>
            ),
            body: (
                <BodyAprendizado 
                    selected={selectedLearningStyle}
                    setSelected={setSelectedLearningStyle}
                />
            ),
            button: (
                <Button 
                    radius={8} 
                    size="lg" 
                    variant="primary" 
                    onPress={handleFinish}
                    disabled={loading}
                >
                    {loading ? 'Criando usuário...' : 'Finalizar Cadastro'}
                </Button>
            ),
        },
    ];

    const { title, description, button, body } = stepper[currentStep];

return (
  <DefaultBackground>
    <View className="flex-1 w-full max-w-md px-8 self-center">
        <View className="flex-1 justify-between">
        <View className="flex flex-col items-center gap-6 mt-10">
          <View className="flex flex-col items-center gap-4">
            {title}
            {description}
          </View>
          {body}
        </View>

        <View className="mb-10">
          {button}
        </View>

      </View>
    </View>
  </DefaultBackground>
);
};

export default Register;
