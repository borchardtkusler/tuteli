import React from 'react';
import { View, TextInput, TextInputProps } from 'react-native';
import { Body } from '../typography';

type Props = TextInputProps & {
  label?: string;
  error?: string;
  className?: string;
};

export function TextInputField({ label, error, className, style, ...props }: Props) {
  return (
    <View className={className}>
      {label && (
        <Body size="sm" weight="medium" className="mb-2 text-neutral-700">
          {label}
        </Body>
      )}
      <TextInput
        style={[
          {
            borderWidth: 1,
            borderColor: error ? '#ef4444' : '#d1d5db',
            borderRadius: 8,
            paddingHorizontal: 16,
            paddingVertical: 12,
            fontSize: 16,
            backgroundColor: '#fff',
          },
          style,
        ]}
        {...props}
      />
      {error && (
        <Body size="xs" weight="regular" className="mt-1 text-red-500">
          {error}
        </Body>
      )}
    </View>
  );
}

