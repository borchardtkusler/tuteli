import * as React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import { twMerge } from 'tailwind-merge';

type TextVariant = 'primary' | 'secondary' | 'error' | 'muted';
type TextWeight = 'regular' | 'medium' | 'bold';
type TextAlign = 'left' | 'center' | 'right' | 'justify';
type TextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

type Props = Omit<RNTextProps, 'style' | 'children'> & {
  variant?: TextVariant;
  size?: TextSize;
  weight?: TextWeight;
  align?: TextAlign;
  className?: string;
  children: React.ReactNode;
  style?: any;
};

const TEXT_SIZE_CLASSES: Record<TextSize, string> = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
};

const VARIANT_CLASSES: Record<TextVariant, string> = {
  primary: 'text-blue-900',
  secondary: 'text-neutral-800',
  error: 'text-red-500',
  muted: 'text-neutral-400',
};

const WEIGHT_CLASSES: Record<TextWeight, string> = {
  regular: 'font-normal',
  medium: 'font-medium',
  bold: 'font-bold',
};

const ALIGN_CLASSES: Record<TextAlign, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
  justify: 'text-justify',
};

export function Text({
  variant = 'primary',
  size = 'md',
  weight = 'regular',
  align = 'left',
  className,
  children,
  ...props
}: Props) {
  const classText = twMerge(
    TEXT_SIZE_CLASSES[size],
    VARIANT_CLASSES[variant],
    WEIGHT_CLASSES[weight],
    ALIGN_CLASSES[align],
    className
  );

  return (
    <RNText
      {...props}
      className={classText}
    >
      {children}
    </RNText>
  );
}