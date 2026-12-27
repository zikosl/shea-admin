import React from 'react';
import { Control, FieldValues, Path, useController } from 'react-hook-form';
import { HelperText, TextInput, TextInputProps } from 'react-native-paper';

type Props<T extends FieldValues> = Omit<TextInputProps, 'value' | 'onChangeText'> & {
  name: Path<T>;
  control: Control<T>;
};

export default function Input<T extends FieldValues>({ name, control, ...props }: Props<T>) {
  const { field, fieldState } = useController({ name, control });
  return <>
    <TextInput mode="outlined" {...props} value={String(field.value ?? '')} onChangeText={field.onChange}
      onBlur={field.onBlur} error={!!fieldState.error} />
    {fieldState.error && <HelperText type="error">{fieldState.error.message}</HelperText>}
  </>;
}
