

import React from 'react';
import { View, Text } from 'react-native';


type MessageBubbleProps = {
    text: string;
};


const MessageBubble: React.FC<MessageBubbleProps> = ({ text }) => {
    return (

        <View className="w-full flex-row justify-end px-4 my-1">


            <View className="bg-blue-300 max-w-[80%] rounded-t-2xl rounded-bl-2xl p-3 shadow">


                <Text className="text-neutrals-100 text-body-md">
                    {text}
                </Text>

            </View>
        </View>
    );
};

export default MessageBubble;