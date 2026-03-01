import React, { useCallback, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Card, Chip, IconButton, Text, useTheme } from "react-native-paper";

type AttributeValue = {
    id?: string | number;
    value: string;
    // image?: string;
};

type ProductAttribute = {
    attribute: { name: string };
    values: AttributeValue[];
};

type AttributeListProps = {
    attributes: ProductAttribute[];
    onEditValue?: (attributeName: string, value: AttributeValue) => void;
    onPressValue?: (attributeName: string, value: AttributeValue) => void;
    /** how many chips to show before collapsing */
    previewCount?: number;
};

export const AttributeList: React.FC<AttributeListProps> = React.memo(
    ({ attributes, onEditValue, onPressValue, previewCount = 6 }) => {
        const theme = useTheme();
        const [expanded, setExpanded] = useState<Record<string, boolean>>({});

        const toggleExpanded = useCallback(
            (attrName: string) =>
                setExpanded((s) => ({ ...s, [attrName]: !s[attrName] })),
            []
        );

        const renderChips = useCallback(
            (attrName: string, values: AttributeValue[]) => {
                const isExpanded = !!expanded[attrName];
                const showAll = isExpanded || values.length <= previewCount;
                const visible = showAll ? values : values.slice(0, previewCount);
                const hiddenCount = Math.max(0, values.length - visible.length);

                return (
                    <View style={styles.chipsWrap}>
                        {visible.map((v) => {
                            const key = v.id ?? v.value;
                            return (
                                <Chip
                                    key={`${attrName}-${key}`}
                                    mode="flat"
                                    onPress={() => onPressValue?.(attrName, v)}
                                    onLongPress={() => onEditValue?.(attrName, v)}
                                    style={[styles.chip, { backgroundColor: theme.colors.surface }]}
                                    textStyle={styles.chipText}
                                    accessibilityLabel={`Value ${v.value} of ${attrName}`}
                                >
                                    {v.value}
                                </Chip>
                            );
                        })}

                        {hiddenCount > 0 && (
                            <Chip
                                mode="outlined"
                                onPress={() => toggleExpanded(attrName)}
                                style={styles.moreChip}
                                accessibilityLabel={`Show ${hiddenCount} more values for ${attrName}`}
                            >
                                +{hiddenCount} more
                            </Chip>
                        )}
                        {isExpanded && values.length > previewCount && (
                            <Chip
                                mode="flat"
                                onPress={() => toggleExpanded(attrName)}
                                style={styles.collapseChip}
                                accessibilityLabel={`Collapse ${attrName}`}
                            >
                                Collapse
                            </Chip>
                        )}
                    </View>
                );
            },
            [expanded, onEditValue, onPressValue, previewCount, theme.colors.surface, toggleExpanded]
        );

        return (
            <View style={styles.container}>
                {attributes.map((attr) => {
                    const name = attr.attribute.name;
                    const count = attr.values.length;
                    return (
                        <Card key={name} style={[styles.card, { backgroundColor: theme.colors.surfaceVariant }]}>
                            <Card.Content style={styles.cardContent}>
                                <View style={styles.header}>
                                    <Text variant="titleMedium" numberOfLines={1} style={styles.title}>
                                        {name}
                                    </Text>
                                    <View style={styles.headerRight}>
                                        <Text variant="bodySmall" style={styles.count}>
                                            {count}
                                        </Text>
                                        <IconButton
                                            icon={expanded[name] ? "chevron-up" : "chevron-down"}
                                            size={18}
                                            onPress={() => toggleExpanded(name)}
                                            accessibilityLabel={`${expanded[name] ? "Collapse" : "Expand"} ${name}`}
                                            style={styles.chev}
                                        />
                                    </View>
                                </View>

                                {renderChips(name, attr.values)}
                            </Card.Content>
                        </Card>
                    );
                })}
            </View>
        );
    }
);

const styles = StyleSheet.create({
    container: {
        gap: 12, // modern spacing between cards; supported on RN 0.71+; if unsupported replace with marginBottom per card
    },
    card: {
        borderRadius: 12,
        elevation: 2,
        overflow: "hidden",
    },
    cardContent: {
        paddingVertical: 10,
        paddingHorizontal: 12,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 8,
    },
    title: {
        flex: 1,
        fontWeight: "700",
        marginRight: 8,
    },
    headerRight: {
        flexDirection: "row",
        alignItems: "center",
    },
    count: {
        opacity: 0.7,
        marginRight: 4,
    },
    chev: {
        margin: 0,
    },
    chipsWrap: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8, // use RN 0.71+; otherwise use marginRight/marginBottom on chips
        marginTop: 4,
    },
    chip: {
        paddingHorizontal: 6,
        height: 36,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 999,
        marginRight: 8,
        marginBottom: 8,
    },
    chipText: {
        fontWeight: "600",
    },
    moreChip: {
        height: 36,
        marginRight: 8,
        marginBottom: 8,
    },
    collapseChip: {
        height: 36,
        marginLeft: 8,
        marginBottom: 8,
    },
});
