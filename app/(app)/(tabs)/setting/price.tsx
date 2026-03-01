import { zodResolver } from '@hookform/resolvers/zod'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import {
  Platform,
  StatusBar
} from 'react-native'
import {
  Button,
  Dialog,
  FAB,
  List,
  Portal,
  Surface,
  useTheme
} from 'react-native-paper'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { z } from 'zod'

import { FormHeader } from '@/components/ui/form-header'
import Input from '@/components/ui/input'
import Select from '@/components/ui/select'
import { useSetting } from '@/hooks/use-setting'
import { toast } from 'sonner-native'
const TAXES_NAMES = ["APP_TAX",
  'NORMAL_DELIVERY_TAX',
  "GROUP_DELIVERY_TAX",
  "STORE_TAX",
  "PICKUP_TAX"];
/* ---------------- schema ---------------- */
const pricingSchema = z.object({
  name: z.literal(TAXES_NAMES),
  price: z.string("invalid number"),
})

type PricingForm = z.infer<typeof pricingSchema>

type PricingItem = {
  name: PricingName;
  price: string
}

/* ---------------- screen ---------------- */
export default function PricingSettingsScreen() {
  const theme = useTheme()
  const insets = useSafeAreaInsets()

  const [visible, setVisible] = useState(false)

  const { addPricing, error, pricings } = useSetting()
  const {
    control,
    handleSubmit,
    reset,
    register
  } = useForm<PricingForm>({
    resolver: zodResolver(pricingSchema),
  })

  const onAdd = async (data: PricingItem) => {
    try {
      await addPricing({
        ...data,
        price: Number(data.price)
      })
      reset()
      toast.success("the price add successfully")
    } catch (error) {
      toast.error("something wrong")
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
      <FormHeader title="Price Settings" />

      {/* List */}
      <List.Section>
        {pricings.map((item, index) => (
          <List.Item
            key={`${item.name}-${index}`}
            title={item.name}
            description={`Value: ${item.price}`}
          />
        ))}

        {pricings.length === 0 && (
          <List.Item
            title="No pricing added yet"
            description="Tap + to add pricing rules"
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
          <Dialog.Title>Add Pricing</Dialog.Title>

          <Dialog.Content style={{ gap: 10 }}>
            <Select
              name="name"
              label="Name"
              data={TAXES_NAMES.map(v => ({ id: v, name: v }))}
              control={control}
            />
            <Input
              label="Price"
              name='price'
              control={control}
            />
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
