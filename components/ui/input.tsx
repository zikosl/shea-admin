import React from 'react';
import { Control, FieldValues, useController } from 'react-hook-form';
import { View } from 'react-native';
import { Input as CustomInput, InputProps } from '@ui-kitten/components';

interface InputTextProps extends React.InputHTMLAttributes<HTMLInputElement> {
    name: string;
    control: Control<FieldValues, any, FieldValues>
}

const Input: React.FC<InputTextProps & InputProps> = ({ name, control, ...props }) => {
    const { field, fieldState: { error } } = useController({
        name,
        defaultValue: "",
        control
    })
    return (
        <CustomInput
            value={field.value}
            onChangeText={nextValue => field.onChange(nextValue)}
            status={error ? 'danger' : 'basic'}
            caption={error?.message}
            {...props} />
    );
};

export default Input;