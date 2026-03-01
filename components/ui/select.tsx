import React from 'react';
import { Control, FieldValues, useController } from 'react-hook-form';
import { HelperText } from 'react-native-paper';
import { Dropdown } from 'react-native-paper-dropdown';

interface SelectProps {
    name: string;
    control: Control<FieldValues, any, FieldValues>;
    label: string;
    data: { id: string | number; name: string }[];
}

const Select: React.FC<SelectProps> = ({ name, control, label, data }) => {
    const { field, fieldState: { error } } = useController({
        name,
        defaultValue: "",
        control,
    });
    return (
        <>
            <Dropdown
                label={label}
                mode="outlined"
                value={field.value}
                hideMenuHeader={true}
                onSelect={field.onChange}
                options={data.map(v => ({ label: v.name, value: v.id.toString() })) ?? []}
            />
            {error && (
                <HelperText type="error" visible={!!error}>
                    {error.message}
                </HelperText>
            )}
        </>
    );
};

export default Select;
