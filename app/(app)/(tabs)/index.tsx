import { Header } from "@/components/ui/header";
import React from "react";
import { Dimensions, ScrollView, StyleSheet, View } from "react-native";
import { LineChart } from "react-native-chart-kit";
import {
    Card,
    Divider,
    Icon,
    Text,
    useTheme,
} from "react-native-paper";

const Dashboard = () => {
    const theme = useTheme();
    const screenWidth = Dimensions.get("window").width - 48;

    // Dummy data
    const stats = [
        { title: "Users", value: 1200, icon: "account-group" },
        { title: "Orders", value: 350, icon: "cart" },
        { title: "Revenue", value: "$12,500", icon: "currency-usd" },
        { title: "Products", value: 85, icon: "cube" },
    ];

    const chartData = {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
            {
                data: [200, 450, 300, 500, 400, 600],
                color: () => theme.colors.primary,
                strokeWidth: 2,
            },
        ],
        legend: ["Monthly Sales"],
    };

    return (
        <ScrollView stickyHeaderIndices={[0]} style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Header title="Home" isBack={false} />

            <View style={styles.content}>
                {/* Stat Cards */}
                <View style={styles.cardRow}>
                    {stats.map((item, index) => (
                        <Card
                            key={index}
                            mode="contained"
                            style={[styles.card, { backgroundColor: theme.colors.surface }]}
                        >
                            <Card.Content style={styles.statContent}>
                                <Icon source={item.icon} size={28} color={theme.colors.primary} />
                                <Text variant="headlineSmall" style={{ fontWeight: "600" }}>
                                    {item.value}
                                </Text>
                                <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                                    {item.title}
                                </Text>
                            </Card.Content>
                        </Card>
                    ))}
                </View>

                {/* Chart */}
                <Card style={styles.sectionCard}>
                    <Card.Title title="Sales Overview" titleVariant="titleLarge" />
                    <Card.Content>
                        <LineChart
                            data={chartData}
                            width={screenWidth}
                            height={220}
                            chartConfig={{
                                backgroundColor: theme.colors.surface,
                                backgroundGradientFrom: theme.colors.surface,
                                backgroundGradientTo: theme.colors.surface,
                                decimalPlaces: 0,
                                color: () => theme.colors.primary,
                                labelColor: () => theme.colors.onSurface,
                                propsForDots: {
                                    r: "6",
                                    strokeWidth: "2",
                                    stroke: theme.colors.primary,
                                },
                            }}
                            style={{ borderRadius: theme.roundness }}
                        />
                    </Card.Content>
                </Card>

                {/* Recent Orders */}
                <Card style={styles.sectionCard}>
                    <Card.Title title="Recent Orders" titleVariant="titleLarge" />
                    <Card.Content>
                        {[
                            { id: 1, product: "T-shirt", status: "Shipped" },
                            { id: 2, product: "Shoes", status: "Pending" },
                            { id: 3, product: "Bag", status: "Delivered" },
                        ].map((order, i, arr) => (
                            <View key={order.id}>
                                <View style={styles.row}>
                                    <Text variant="bodyLarge">{order.product}</Text>
                                    <Text
                                        variant="bodyMedium"
                                        style={{ color: theme.colors.primary }}
                                    >
                                        {order.status}
                                    </Text>
                                </View>
                                {i < arr.length - 1 && <Divider />}
                            </View>
                        ))}
                    </Card.Content>
                </Card>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    content: { padding: 16 },
    cardRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },
    card: {
        width: "48%",
        marginBottom: 16,
        borderRadius: 16,
        elevation: 2,
    },
    statContent: {
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        paddingVertical: 12,
    },
    sectionCard: {
        marginBottom: 16,
        borderRadius: 16,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 12,
    },
});

export default Dashboard;
