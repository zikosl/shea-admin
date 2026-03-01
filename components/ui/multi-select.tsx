import React from "react";
import { Control, FieldValues, useController } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import { Chip, HelperText, Text, useTheme } from "react-native-paper";

interface Option {
    label: string;
    value: string | number;
}

interface MultiSelectProps {
    name: string;
    control: Control<FieldValues, any, FieldValues>;
    options: Option[];
    label?: string;
}

const MultiSelect: React.FC<MultiSelectProps> = ({
    name,
    control,
    options,
    label,
}) => {
    const theme = useTheme();

    const {
        field: { onChange, value },
        fieldState: { error },
    } = useController({
        name,
        control,
    });

    const handleToggle = (val: string | number) => {
        let newValue: (string | number)[] = Array.isArray(value) ? [...value] : [];
        if (newValue.includes(val)) {
            newValue = newValue.filter((v) => v !== val);
        } else {
            newValue.push(val);
        }
        onChange(newValue);
    };
    return (
        <View style={styles.container}>
            {label && (
                <Text
                    variant="titleMedium"
                    style={[
                        styles.label,
                        { color: theme.colors.onSurfaceVariant },
                    ]}
                >
                    {label}
                </Text>
            )}

            <View style={styles.chipsContainer}>
                {options.map((opt) => {
                    const isSelected = Array.isArray(value) && value.includes(opt.value);

                    return (
                        <Chip
                            key={opt.value}
                            selected={isSelected}
                            onPress={() => handleToggle(opt.value)}
                            mode="outlined"
                            style={[
                                styles.chip,
                                {
                                    backgroundColor: isSelected
                                        ? theme.colors.primaryContainer
                                        : theme.colors.surface,
                                    borderColor: isSelected
                                        ? theme.colors.primary
                                        : theme.colors.outlineVariant,
                                },
                            ]}
                            textStyle={{
                                color: isSelected
                                    ? theme.colors.onPrimaryContainer
                                    : theme.colors.onSurfaceVariant,
                                fontWeight: isSelected ? "600" : "400",
                            }}
                        >
                            {opt.label}
                        </Chip>
                    );
                })}
            </View>

            {error && <HelperText type="error">{error.message}</HelperText>}
        </View>
    );
};

export default MultiSelect;

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
    },
    label: {
        marginBottom: 12,
    },
    chipsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
    },
    chip: {
        borderRadius: 24,
        marginVertical: 4,
    },
});
