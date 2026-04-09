import React, { useState } from "react";
import { Control, FieldValues, useController } from "react-hook-form";
import { Keyboard, Platform, StyleSheet, View } from "react-native";
import {
    Chip,
    HelperText,
    TextInput as PaperInput,
    Text,
    TextInputProps,
    useTheme,
} from "react-native-paper";

type Option = string; // stored as plain strings in the field array

interface MultiValueInputProps {
    name: string;
    control: Control<FieldValues, any, FieldValues>;
    label?: string;
    defaultValues?: string[];
    callback?: (_: any) => any;
    placeholder?: string;
    /** If true, prevent duplicate items (default: true) */
    unique?: boolean;
    /** Maximum number of items allowed (optional) */
    maxItems?: number;
    /** Characters to split pasted values into multiple items (default: comma) */
    separators?: string[];
    /** normalize function (e.g. (s) => s.trim().toLowerCase()) */
    normalize?: (v: string) => string;
    /** Props forwarded to the inner Paper TextInput */
    inputProps?: Partial<TextInputProps>;
    disabled?: boolean;
    fieldError?: string
}

export default function MultiValueInput({
    name,
    control,
    label,
    placeholder = "Type and press Enter or +",
    unique = true,
    maxItems,
    separators = [","],
    normalize,
    inputProps,
    defaultValues,
    callback,
    disabled = false,
    fieldError
}: MultiValueInputProps) {
    const theme = useTheme();

    const {
        field: { value = [], onChange },
        fieldState: { error },
    } = useController({
        name,
        control,
        defaultValue: [],
    });

    const [text, setText] = useState<string>("");

    const applyNormalize = (s: string) => (normalize ? normalize(s) : s.trim());

    const canAddCandidate = (raw: string) => {
        const v = applyNormalize(raw);
        if (!v) return false;

        if (unique && value.some((item: string) => applyNormalize(String(item)) === v)) return false;
        if (typeof maxItems === "number" && value.length >= maxItems) return false;
        return true;
    };

    const splitBySeparators = (s: string) => {
        if (!s) return [];
        const escaped = separators.map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("");
        const re = new RegExp("[" + escaped + "]+");
        return s.split(re).map((p) => applyNormalize(p)).filter(Boolean);
    };

    const add = (raw: string) => {
        const parts = splitBySeparators(raw);
        if (!parts.length) return;
        const existing = value.map((v: string) => applyNormalize(String(v)));
        const toAdd: string[] = [];
        for (const p of parts) {
            if (unique && existing.includes(p)) continue;
            if (typeof maxItems === "number" && value.length + toAdd.length >= maxItems) break;
            toAdd.push(p);
        }
        if (!toAdd.length) {
            setText("");
            return;
        }
        const next = [...value, ...toAdd];
        onChange(next);
        setText("");
        if (Platform.OS !== "web") Keyboard.dismiss();
    };

    const removeAt = (index: number) => {
        const next = value.filter((_: any, i: number) => i !== index);
        onChange(next);
    };

    const onSubmitEditing = () => {
        if (!text) return;
        add(text);
    };

    const onChangeText = (t: string) => {
        if (callback) t = callback(t);

        setText(t);
        // auto-split if separators are present and user typed/pasted a list
        const containsSep = separators.some((s) => t.includes(s));
        if (containsSep) {
            // if ends with separator or user pasted a comma-separated list (web), add immediately
            const lastChar = t.trim().slice(-1);
            if (separators.includes(lastChar) || Platform.OS === "web") {
                add(t);
            }
        }
    };

    const handleBackspaceWhenEmpty = (e: any) => {
        // On many platforms PaperInput forwards onKeyPress
        if (e.nativeEvent?.key === "Backspace" && text === "" && value.length > 0) {
            // remove last
            removeAt(value.length - 1);
        }
    };

    return (
        <>
            {label && (
                <Text variant="titleSmall" style={[styles.label, { color: theme.colors.onSurfaceVariant }]}>
                    {label}
                </Text>
            )}

            <PaperInput
                mode="outlined"
                placeholder={placeholder}
                value={text}
                onChangeText={onChangeText}
                onSubmitEditing={onSubmitEditing}
                onKeyPress={handleBackspaceWhenEmpty}
                right={
                    <PaperInput.Icon
                        icon="plus"
                        onPress={() => text && canAddCandidate(text) && add(text)}
                        forceTextInputFocus={false}
                        color={theme.colors.primary}
                    />
                }
                error={!!error}
                editable={!disabled}
                {...inputProps}
            />

            <View style={styles.chipsContainer}>
                {Array.isArray(defaultValues) &&
                    defaultValues.map((v: any, i: number) => (
                        <Chip
                            key={`${String(v)}-${i}`}
                            mode="outlined"
                            style={[
                                styles.chip,
                                { backgroundColor: theme.colors.surface, borderColor: theme.colors.outlineVariant },
                            ]}
                            textStyle={{ color: theme.colors.onSurfaceVariant }}
                        >
                            {String(v)}
                        </Chip>
                    ))}
                {Array.isArray(value) &&
                    value.map((v: any, i: number) => (
                        <Chip
                            key={`${String(v)}-${i}`}
                            mode="outlined"
                            onClose={() => removeAt(i)}
                            style={[
                                styles.chip,
                                { backgroundColor: theme.colors.surface, borderColor: theme.colors.outlineVariant },
                            ]}
                            textStyle={{ color: theme.colors.onSurfaceVariant }}
                            accessibilityLabel={`Remove ${v}`}
                        >
                            {String(v)}
                        </Chip>
                    ))}
            </View>

            {(error || fieldError) && <HelperText type="error">{error?.message ?? fieldError}</HelperText>}

            {typeof maxItems === "number" && (
                <HelperText type="info">{`${value.length}/${maxItems}`}</HelperText>
            )}
        </>
    );
}

const styles = StyleSheet.create({
    label: {
        marginBottom: 8,
    },
    chipsContainer: {
        marginTop: 12,
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 2,
    },
    chip: {
        borderRadius: 20,
        marginVertical: 2,
        marginRight: 2,
    },
});
