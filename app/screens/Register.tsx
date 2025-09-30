import { useState } from 'react';
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Book, ChevronRight, Gamepad2, ImageIcon, MessageSquare } from 'lucide-react-native';
import { TextInputField } from 'components/ui/form/TextInputField';
import { Button } from 'components/ui/button/Button';
import { Body, Subtitle, Title } from 'components/ui/typography';
import { DefaultBackground } from 'components/background/DefaultBackground';
import { Checkbox } from 'components/ui/checkbox/Checkbox';
import { DifficultyIds, DifficultyNames, DifficultyName, DifficultyId, LearningStyleIds, LearningStyleId, LearningStyleNames } from "../types";

const Logo = require('../assets/logo.png');

interface Stepper {
    title: React.ReactNode;
    description: React.ReactNode;
    body: React.ReactNode;
    button: React.ReactNode;
}

const icons: Record<LearningStyleId, React.ReactNode> = {
  [LearningStyleIds.VISUAL]: <ImageIcon size={18} />,
  [LearningStyleIds.AUDITORY]: <MessageSquare size={18} />,
  [LearningStyleIds.READING]: <Book size={18} />,
  [LearningStyleIds.KINESTHETIC]: <Gamepad2 size={18} />,
};

const BodyCadastro = () => {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    return (
        <View className="w-full flex flex-col gap-3">
            <Subtitle size="md" weight="semibold" className="text-left">
                Nome
            </Subtitle>
            <TextInputField
                placeholder="Digite seu nome"
                className="w-full rounded-sm border border-gray-300 mb-3" value={name} onChange={setName} />
            <Subtitle size="md" weight="semibold" className="text-left">
                Idade
            </Subtitle>
            <TextInputField
                placeholder="Digite sua idade"
                keyboardType="numeric"
                className="w-full rounded-lg border border-gray-300" value={age} onChange={setAge} />
        </View>
    );
};

const BodyDificuldades = () => {
    const [selected, setSelected] = useState<DifficultyId[]>([]);

    const toggle = (id: DifficultyId, checked: boolean) => {
        if (checked) {
            // Adiciona a dificuldade se foi marcada
            setSelected(prev => [...prev, id]);
        } else {
            // Remove a dificuldade se foi desmarcada
            setSelected(prev => prev.filter(difficultyId => difficultyId !== id));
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

const BodyAprendizado = () => {
    const [selected, setSelected] = useState<LearningStyleId | null>(null);

    const toggle = (id: LearningStyleId, checked: boolean) => {
        if (checked) {
            // Seleciona apenas este estilo de aprendizagem
            setSelected(id);
        } else {
            // Remove a seleção
            setSelected(null);
        }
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
                />
            ))}
        </View>
    );
};

const Register = () => {
    const navigation = useNavigation();
    const [currentStep, setCurrentStep] = useState(0);

    const handleNext = () => {
        if (currentStep < stepper.length - 1) setCurrentStep((s) => s + 1);
    };

    const handleFinish = () => {
        // Fazer handle de finalizar
        navigation.navigate('Upload' as never);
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
            body: <BodyCadastro />,
            button: (
                <Button radius={8} size="lg" variant="primary" onPress={handleNext}>
                    Continuar
                </Button>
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
            body: <BodyDificuldades />,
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
            body: <BodyAprendizado />,
            button: (
                <Button radius={8} size="lg" variant="primary" onPress={handleFinish}>
                    Finalizar Cadastro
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
