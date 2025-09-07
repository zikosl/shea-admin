import React from 'react';
import { Control, FieldValues, useController } from 'react-hook-form';
import { View } from 'react-native';
import { Select as CustomSelect, IndexPath, SelectItem, SelectProps } from '@ui-kitten/components';

interface SelectTextProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    name: string;
    control: Control<FieldValues, any, FieldValues>
}

const Select: React.FC<SelectTextProps & SelectProps & { data: any[] }> = ({ name, data, control, ...props }) => {
    const { field, fieldState: { error } } = useController({
        name,
        defaultValue: "",
        control
    })

    const [selectedIndex, setSelectedIndex] = React.useState<IndexPath | IndexPath[]>();
    return (
        <CustomSelect
            value={data[selectedIndex?.row]?.name ?? data.find(v => v.id == field.value)?.name}
            selectedIndex={selectedIndex}
            placeholder={`Select a ${props.label}`}
            onSelect={index => {
                field.onChange(data[index.row].id);
                setSelectedIndex(index)
            }}
            status={error ? 'danger' : 'basic'}
            caption={error?.message}
            {...props}
        >
            {
                data.map((v, i) => <SelectItem key={i} title={v.name} />)
            }
        </CustomSelect>
    );
};

export default Select;