// hooks/use-auth.ts

import { settingController } from "@/controller/setting";
import { useSelector } from '@legendapp/state/react';

export const useSetting = () => {
    const state = useSelector(() => ({
        pricings: settingController.pricings.get(),
        schedules: settingController.schedules.get(),
        loading: settingController.loading.get(),
        error: settingController.error.get(),
    }));
    return {
        // Core Auth State
        ...state,

        // Authentication Operations
        addSchedule: settingController.postSchedule.bind(settingController),
        addPricing: settingController.postPricing.bind(settingController),
        listPricing: settingController.listPricing.bind(settingController),
        listSchedules: settingController.listSchedules.bind(settingController),
        deleteSchedule: settingController.deleteSchedule.bind(settingController),
    };
};

export type useSettingReturn = ReturnType<typeof useSetting>;