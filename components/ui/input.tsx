import React from 'react';
import { Control, FieldValues, useController } from 'react-hook-form';
import { HelperText, TextInput as PaperInput } from 'react-native-paper';

type InputFormat = 'time' | 'number';

interface InputTextProps {
    name: string;
    control: Control<FieldValues, any, FieldValues>;
    label?: string;
    placeholder?: string;
    secureTextEntry?: boolean;
    format?: InputFormat; // <-- new prop
}

const formatTime = (value: string) => {
    // remove non-digits and limit to 4 characters
    const digits = value.replace(/\D/g, '').slice(0, 4);
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)}:${digits.slice(2)}`;
};

const formatNumber = (value: string) => value.replace(/[^\d]/g, '');

const Input: React.FC<InputTextProps> = ({ name, control, format, ...props }) => {
    const {
        field: { onChange, onBlur, value },
        fieldState: { error },
    } = useController({
        name,
        control,
        defaultValue: '',
    });

    const handleChange = (text: string) => {
        if (format === 'time') {
            onChange(formatTime(text));
        } else if (format === 'number') {
            onChange(formatNumber(text));
        } else {
            onChange(text);
        }
    };

    return (
        <>
            <PaperInput
                mode="outlined"
                value={value}
                onChangeText={handleChange}
                onBlur={onBlur}
                error={!!error}
                {...props}
            />
            {error && <HelperText type="error">{error.message}</HelperText>}
        </>
    );
};

export default Input;
