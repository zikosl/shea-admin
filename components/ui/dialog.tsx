import React from 'react';
import { Button, Dialog, Portal, Text } from 'react-native-paper';

interface ConfirmDialogProps {
    visible: boolean;
    title?: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
    confirmText?: string;
    cancelText?: string;
}

export default function ConfirmDialog({
    visible,
    title = "Confirm",
    message,
    onConfirm,
    onCancel,
    confirmText = "Yes",
    cancelText = "No",
}: ConfirmDialogProps) {
    return (
        <Portal>
            <Dialog visible={visible} onDismiss={onCancel}>
                <Dialog.Title>{title}</Dialog.Title>
                <Dialog.Content>
                    <Text variant="bodyMedium" >{message}</Text>
                </Dialog.Content>
                <Dialog.Actions>
                    <Button onPress={onCancel}>{cancelText}</Button>
                    <Button textColor="red" onPress={onConfirm}>
                        {confirmText}
                    </Button>
                </Dialog.Actions>
            </Dialog>
        </Portal>
    );
}
