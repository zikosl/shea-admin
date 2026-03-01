import React, { useState } from 'react';
import { useController } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { Text, TextInput, useTheme } from 'react-native-paper';

type TextAreaProps = {
    name: string;
    control: any;
    label: string;
    placeholder?: string;
    numberOfLines?: number;
    maxLength?: number;
};

export default function TextArea({
    name,
    control,
    label,
    placeholder,
    numberOfLines = 4,
    maxLength = 300,
}: TextAreaProps) {
    const theme = useTheme();

    const {
        field: { onChange, onBlur, value },
        fieldState: { error },
    } = useController({
        name,
        control,
        defaultValue: '',
    });

    const [charCount, setCharCount] = useState(value.length);

    const handleChange = (text: string) => {
        if (text.length <= maxLength) {
            onChange(text);
            setCharCount(text.length);
        }
    };

    return (
        <View style={{ marginVertical: 8 }}>
            <TextInput
                label={label}
                placeholder={placeholder}
                value={value}
                onChangeText={handleChange}
                onBlur={onBlur}
                multiline
                numberOfLines={numberOfLines}
                style={[styles.textArea, { borderColor: error ? theme.colors.error : theme.colors.outline }]}
                mode="outlined"
            />
            <View style={styles.footer}>
                {error && <Text style={{ color: theme.colors.error }}>{error.message}</Text>}
                <Text style={{ color: theme.colors.onSurfaceVariant }}>
                    {charCount}/{maxLength}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    textArea: {
        textAlignVertical: 'top', // top align for Android
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 4,
    },
});
