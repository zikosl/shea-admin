import React, { useCallback, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Card, Chip, Text, useTheme } from "react-native-paper";

type Tag = {
    id?: string | number;
    value: string;
};

type TagListProps = {
    tags: Tag[];
    onEditTag?: (tag: Tag) => void;
    onPressTag?: (tag: Tag) => void;
    /** how many chips to show before collapsing */
    previewCount?: number;
};

export const TagList: React.FC<TagListProps> = React.memo(
    ({ tags, onEditTag, onPressTag, previewCount = 6 }) => {
        const theme = useTheme();
        const [expanded, setExpanded] = useState(false);

        const toggleExpanded = useCallback(
            () => setExpanded((s) => !s),
            []
        );

        const showAll = expanded || tags.length <= previewCount;
        const visible = showAll ? tags : tags.slice(0, previewCount);
        const hiddenCount = Math.max(0, tags.length - visible.length);

        return (
            <Card style={[styles.card, { backgroundColor: theme.colors.surfaceVariant }]}>
                <Card.Content style={styles.cardContent}>
                    <View style={styles.header}>
                        <Text variant="titleMedium" numberOfLines={1} style={styles.title}>
                            Tags
                        </Text>
                        <View style={styles.headerRight}>
                            <Text variant="bodySmall" style={styles.count}>
                                {tags.length}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.chipsWrap}>
                        {visible.map((tag) => {
                            const key = tag.id ?? tag.value;
                            return (
                                <Chip
                                    key={`tag-${key}`}
                                    mode="flat"
                                    onPress={() => onPressTag?.(tag)}
                                    onLongPress={() => onEditTag?.(tag)}
                                    style={[styles.chip, { backgroundColor: theme.colors.surface }]}
                                    textStyle={styles.chipText}
                                    accessibilityLabel={`Tag ${tag.value}`}
                                >
                                    {tag.value}
                                </Chip>
                            );
                        })}

                        {hiddenCount > 0 && (
                            <Chip
                                mode="outlined"
                                onPress={toggleExpanded}
                                style={styles.moreChip}
                                accessibilityLabel={`Show ${hiddenCount} more tags`}
                            >
                                +{hiddenCount} more
                            </Chip>
                        )}
                        {expanded && tags.length > previewCount && (
                            <Chip
                                mode="flat"
                                onPress={toggleExpanded}
                                style={styles.collapseChip}
                                accessibilityLabel="Collapse tags"
                            >
                                Collapse
                            </Chip>
                        )}
                    </View>
                </Card.Content>
            </Card>
        );
    }
);

TagList.displayName = "TagList";

const styles = StyleSheet.create({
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
    chipsWrap: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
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
