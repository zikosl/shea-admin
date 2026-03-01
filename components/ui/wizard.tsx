// src/components/ui/Wizard.tsx
import React, { createContext, useContext, useMemo, useState } from "react";
import {
    StyleSheet,
    View,
    type LayoutChangeEvent,
    type StyleProp,
    type ViewStyle,
} from "react-native";
import { Button, IconButton, Text, useTheme } from "react-native-paper";

type WizardContextValue = {
    activeIndex: number;
    total: number;
    next: () => void;
    previous: () => void;
    goTo: (index: number) => void;
    isFirst: boolean;
    isLast: boolean;
    reset: () => void;
};

const WizardContext = createContext<WizardContextValue | null>(null);

export function useWizard() {
    const ctx = useContext(WizardContext);
    if (!ctx) throw new Error("useWizard must be used inside Wizard");
    return ctx;
}

type WizardProps = {
    children: React.ReactNode;
    initialIndex?: number;
    loading?: boolean;
    onStepChange?: (index: number) => void;
    onFinish?: (allStepsCount: number) => void;
    style?: StyleProp<ViewStyle>;
};

export const Wizard: React.FC<WizardProps> & {
    Step: typeof WizardStep;
    Next: typeof WizardNext;
    Previous: typeof WizardPrevious;
    Finish: typeof WizardFinish;
} = ({ children, initialIndex = 0, onStepChange, onFinish, loading, style }) => {
    // Collect steps from children (expect Wizard.Step elements)
    const childrenArray = React.Children.toArray(children).filter((c) =>
        React.isValidElement(c)
    ) as React.ReactElement[];

    // Titles and nodes
    const steps = childrenArray.map((child) => {
        return {
            title: (child.props as any).title || "",
            node: child,
        };
    });

    const total = steps.length;
    const [activeIndex, setActiveIndex] = useState(() =>
        Math.min(Math.max(0, initialIndex), Math.max(0, total - 1))
    );

    // Optional: measure width to draw lines proportionally (not required)
    const [containerWidth, setContainerWidth] = useState<number | null>(null);
    const onLayout = (e: LayoutChangeEvent) => setContainerWidth(e.nativeEvent.layout.width);

    const next = async () => {
        const currentStep = steps[activeIndex];
        const validateFn = (currentStep.node.props as any).validate;

        // if validate function exists and returns false, block navigation
        if (validateFn) {
            const validate = await validateFn()
            if (!validate) {
                return;
            }
        }

        setActiveIndex((prev) => {

            const nextIndex = Math.min(prev + 1, total - 1);
            if (nextIndex !== prev) onStepChange?.(nextIndex);
            return nextIndex;
        });
    };

    const previous = () => {
        setActiveIndex((prev) => {
            const prevIndex = Math.max(prev - 1, 0);
            if (prevIndex !== prev) onStepChange?.(prevIndex);
            return prevIndex;
        });
    };

    const goTo = (index: number) => {
        const i = Math.min(Math.max(0, index), total - 1);
        setActiveIndex(i);
        onStepChange?.(i);
    };

    const reset = () => {
        setActiveIndex(0);
        onStepChange?.(0);
    };

    const finish = () => {
        onFinish?.(total);
    };

    const contextValue = useMemo(
        () => ({
            activeIndex,
            total,
            next,
            previous,
            goTo,
            isFirst: activeIndex === 0,
            isLast: activeIndex === total - 1,
            reset,
        }),
        [activeIndex, total]
    );

    const theme = useTheme();

    return (
        <WizardContext.Provider value={contextValue}>
            <View style={[styles.container, style]} onLayout={onLayout}>
                {/* Step indicator */}
                <View style={styles.stepContainer}>
                    {steps.map((s, index) => {
                        const isActive = index === activeIndex;
                        const isCompleted = index < activeIndex;

                        return (
                            <View key={index} style={styles.stepWrapper}>
                                <View
                                    style={[
                                        styles.stepCircle,
                                        {
                                            borderColor: isActive ? theme.colors.primary : theme.colors.outline,
                                            backgroundColor: isCompleted
                                                ? theme.colors.primary
                                                : isActive
                                                    ? theme.colors.primaryContainer
                                                    : theme.colors.surface,
                                        },
                                    ]}
                                >
                                    {isCompleted ? (
                                        <IconButton
                                            icon="check"
                                            size={16}
                                            iconColor={theme.colors.onPrimary}
                                            style={{ margin: 0 }}
                                        />
                                    ) : (
                                        <Text
                                            variant="labelMedium"
                                            style={{
                                                color: isActive
                                                    ? theme.colors.onPrimaryContainer
                                                    : theme.colors.onSurfaceVariant,
                                            }}
                                        >
                                            {index + 1}
                                        </Text>
                                    )}
                                </View>

                                <Text
                                    variant="labelSmall"
                                    style={{
                                        color: isActive ? theme.colors.primary : theme.colors.onSurfaceVariant,
                                        marginTop: 6,
                                        textAlign: "center",
                                        maxWidth: 80,
                                    }}
                                    numberOfLines={2}
                                >
                                    {s.title}
                                </Text>

                                {/* connecting line between items */}
                                {index < steps.length - 1 && (
                                    <View
                                        style={[
                                            styles.line,
                                            {
                                                backgroundColor: isCompleted ? theme.colors.primary : theme.colors.outlineVariant,
                                                // line placement will be absolute over the stepWrapper
                                            },
                                        ]}
                                    />
                                )}
                            </View>
                        );
                    })}
                </View>

                {/* Content area */}
                <View style={[styles.content, { backgroundColor: theme.colors.surfaceVariant }]}>
                    {/* render only the active step node */}
                    {steps[activeIndex]?.node}
                </View>

                {/* Controls row */}
                <View style={styles.controls}>
                    <WizardPrevious />
                    {!contextValue.isLast ? (
                        <WizardNext />
                    ) : (
                        <WizardFinish loading={loading} onFinish={finish} />
                    )}
                </View>
            </View>
        </WizardContext.Provider>
    );
};

/* ---------------- Subcomponents ---------------- */

/**
 * Wizard.Step
 * Usage: <Wizard.Step title="My step"> ... </Wizard.Step>
 * Step is just a semantic wrapper — content will be rendered by Wizard based on activeIndex.
 */
export const WizardStep: React.FC<{ title: string; children: React.ReactNode; validate?: () => Promise<boolean>; }> = ({ children }) => {
    // This component is only used as a declarative container for steps.
    return <>{children}</>;
};

/**
 * Wizard.Next
 * Renders a button that calls wizard.next(). Automatically disabled if it's the last step.
 * You can pass `label` prop to customize text or any Button props (mode, style).
 */
export const WizardNext: React.FC<{ label?: string; mode?: "contained" | "outlined" | "text" }> = ({
    label = "Next",
    mode = "contained",
}) => {
    const ctx = useContext(WizardContext);
    if (!ctx) throw new Error("WizardNext must be used inside Wizard");
    const theme = useTheme();
    return (
        <Button
            mode={mode}
            onPress={ctx.next}
            disabled={ctx.isLast}
            contentStyle={{ paddingVertical: 1 }}
            style={{ marginLeft: "auto" }}
            buttonColor={mode === "contained" ? theme.colors.primary : undefined}
        >
            {label}
        </Button>
    );
};

/**
 * Wizard.Previous
 * Renders a button that calls wizard.previous(). Hidden when on first step by default.
 */
export const WizardPrevious: React.FC<{ label?: string; showIfFirst?: boolean; mode?: "outlined" | "text" | "contained" }> = ({
    label = "Previous",
    showIfFirst = false,
    mode = "outlined",
}) => {
    const ctx = useContext(WizardContext);
    if (!ctx) throw new Error("WizardPrevious must be used inside Wizard");
    if (ctx.isFirst && !showIfFirst) return null;
    return (
        <Button mode={mode} onPress={ctx.previous} disabled={ctx.isFirst}>
            {label}
        </Button>
    );
};

/**
 * Wizard.Finish
 * Renders a Finish button that calls the provided onFinish (usually triggers the parent callback).
 * It is meant to be used in the controls area; the Wizard automatically shows Wizard.Finish when on last step,
 * but you can also render it manually inside step content if you prefer.
 */
export const WizardFinish: React.FC<{ label?: string; onFinish?: () => void; mode?: "contained" | "outlined" | "text"; loading?: boolean }> = ({
    label = "Finish",
    onFinish,
    mode = "contained",
    loading
}) => {
    const ctx = useContext(WizardContext);
    const theme = useTheme();
    if (!ctx) throw new Error("WizardFinish must be used inside Wizard");
    const handle = () => {
        onFinish?.();
    };
    return (
        <Button
            mode={mode}
            onPress={handle}
            loading={loading}
            disabled={!ctx.isLast}
            buttonColor={mode === "contained" ? theme.colors.primary : undefined}
        >
            {label}
        </Button>
    );
};

/* Attach subcomponents */
Wizard.Step = WizardStep;
Wizard.Next = WizardNext;
Wizard.Previous = WizardPrevious;
Wizard.Finish = WizardFinish;

/* ---------------- Styles ---------------- */
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    stepContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 20,
    },
    stepWrapper: {
        alignItems: "center",
        flex: 1,
        paddingHorizontal: 6,
        // keep line absolutely positioned inside wrapper
    },
    stepCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        borderWidth: 2,
        justifyContent: "center",
        alignItems: "center",
    },
    line: {
        position: "absolute",
        height: 2,
        left: "50%",
        right: -50,
        top: 18,
        zIndex: -1,
    },
    content: {
        flex: 1,
        borderRadius: 12,
        padding: 18,
    },
    controls: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 16,
        gap: 8,
    },
});
