import { zodResolver } from '@hookform/resolvers/zod'
import DateTimePicker from '@react-native-community/datetimepicker'
import React, { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import {
    Platform,
    StatusBar
} from 'react-native'
import {
    Button,
    Dialog,
    FAB,
    IconButton,
    List,
    Portal,
    Surface,
    useTheme
} from 'react-native-paper'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { z } from 'zod'

import { FormHeader } from '@/components/ui/form-header'
import Input from '@/components/ui/input'
import { useSetting } from '@/hooks/use-setting'
import { toast } from 'sonner-native'

/* ---------------- schema ---------------- */
const scheduleSchema = z.object({
    time: z
        .string()
        .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Invalid time'),
})

type ScheduleForm = z.infer<typeof scheduleSchema>

/* ---------------- screen ---------------- */
export default function ScheduleSettingsScreen() {
    const theme = useTheme()
    const insets = useSafeAreaInsets()

    const [visible, setVisible] = useState(false)
    const [pickerOpen, setPickerOpen] = useState(false)

    const { addSchedule, deleteSchedule, schedules: times } = useSetting();
    const {
        control,
        handleSubmit,
        setValue,
        reset,
    } = useForm<ScheduleForm>({
        resolver: zodResolver(scheduleSchema),
    })

    /* ---------------- helpers ---------------- */
    const sortedTimes = useMemo(
        () => [...times].sort(),
        [times]
    )

    const onAdd = async ({ time }: ScheduleForm) => {
        try {
            await addSchedule({
                time: time.toString()
            })
            toast.success('Schedule added')
            reset()
        } catch (error) {
            toast.error('Schedule not added')
        }
        setVisible(false)
    }

    return (
        <Surface
            style={{
                flex: 1,
                backgroundColor: theme.colors.background,
                padding: 10,
                paddingTop:
                    Platform.OS === 'android'
                        ? StatusBar.currentHeight
                        : insets.top,
            }}
        >
            <FormHeader title="Schedule Settings" />

            {/* List */}
            <List.Section>
                {sortedTimes.map((t, index) => (
                    <List.Item
                        key={`${t.time}-${index}`}
                        title={t.time}
                        left={props => (
                            <List.Icon {...props} icon="clock-outline" />
                        )}
                        right={() => (
                            <IconButton
                                icon="delete-outline"
                                onPress={() => deleteSchedule(t.id)}
                            />
                        )}
                    />
                ))}

                {times.length === 0 && (
                    <List.Item
                        title="No schedules added yet"
                        description="Tap + to add schedules"
                    />
                )}
            </List.Section>

            {/* FAB */}
            <FAB
                icon="plus"
                onPress={() => setVisible(true)}
                style={{
                    position: 'absolute',
                    right: 16,
                    bottom: 16,
                }}
            />

            {/* Dialog */}
            <Portal>
                <Dialog visible={visible} onDismiss={() => setVisible(false)}>
                    <Dialog.Title>Add Schedule</Dialog.Title>

                    <Dialog.Content style={{ gap: 10 }}>
                        <Input
                            name="time"
                            label="Time (HH:mm)"
                            control={control}
                            placeholder="17:00"
                            format='time'
                        />

                        {pickerOpen && (
                            <DateTimePicker
                                value={new Date()}
                                mode="time"
                                display={
                                    Platform.OS === 'ios'
                                        ? 'spinner'
                                        : 'default'
                                }
                                onChange={(_, d) => {
                                    setPickerOpen(false)
                                    if (!d) return

                                    const value = `${d
                                        .getHours()
                                        .toString()
                                        .padStart(2, '0')}:${d
                                            .getMinutes()
                                            .toString()
                                            .padStart(2, '0')}`

                                    setValue('time', value, {
                                        shouldValidate: true,
                                    })
                                }}
                            />
                        )}
                    </Dialog.Content>

                    <Dialog.Actions>
                        <Button onPress={() => setVisible(false)}>
                            Cancel
                        </Button>
                        <Button
                            mode="contained"
                            onPress={handleSubmit(onAdd)}
                        >
                            Add
                        </Button>
                    </Dialog.Actions>
                </Dialog>
            </Portal>
        </Surface>
    )
}
