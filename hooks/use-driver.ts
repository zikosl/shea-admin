// hooks/use-auth.ts

import { driverController } from "@/controller/driver";
import { useSelector } from '@legendapp/state/react';

export const useDriver = () => {
    const state = useSelector(() => ({
        drivers: driverController.observableState.drivers.get(),
        currentDriver: driverController.observableState.currentDriver.get(),
        loading: driverController.observableState.loading.get(),
        error: driverController.observableState.error.get(),
    }));
    return {
        // Core Auth State
        ...state,

        // Authentication Operations
        createDriver: driverController.post.bind(driverController),
        updateDriver: driverController.put.bind(driverController),
        setCurrentDriver: driverController.setCurrentDriver.bind(driverController),
        getDriver: driverController.get.bind(driverController),
        deleteDriver: driverController.delete.bind(driverController),
        listDrivers: driverController.list.bind(driverController),
    };
};

export type useDriverReturn = ReturnType<typeof useDriver>;