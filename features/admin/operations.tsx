import React from 'react';
import { ActivityIndicator, Alert, FlatList, Pressable, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useTheme } from 'react-native-paper';
import { radius, spacing } from '@/constants/design';
import { ADMIN_DASHBOARD_STATS } from '@/features/admin/stats-query';
import { adminData, loadBoard, type DispatchBoard } from './data';
import { Action, AppText, FieldInput, openSection, Page, PageScroll, State, Tile, useBottomSpacing } from './ui';
import { useStaff } from './staff-context';

type Stats = { today: { orders: number }; totalOrders: number; pendingDeliveries: number; partnersCount: number; driversCount: number; nichesCount: number; pendingProductRequests: number };
type OrderRow = { id: number; version: number; date: string; status: string; subtotal: number; partner?: { companyName: string; avatar?: string }; delivery?: { status: string }; items?: { id: number; nameSnapshot?: string; quantity: number; price: number; product?: { image?: { url?: string } } }[] };
const errorText = (e: unknown) => e instanceof Error ? e.message : 'Unable to load data.';

export function Dashboard() {
  const { can } = useStaff();
  const [stats, setStats] = React.useState<Stats | null>(null);
  const [error, setError] = React.useState('');
  const [revision, setRevision] = React.useState(0);
  useFocusEffect(React.useCallback(() => {
    let active = true;
    setError('');
    void adminData.request<{ adminDashboardStats: Stats }>(ADMIN_DASHBOARD_STATS).then(result => {
      if (active) setStats(result.adminDashboardStats);
    }).catch(e => { if (active) setError(errorText(e)); });
    return () => { active = false; };
  }, [revision]));
  const { colors } = useTheme();
  const metrics = stats ? [
    ['Orders today', stats.today.orders], ['Pending deliveries', stats.pendingDeliveries],
    ['Partners', stats.partnersCount], ['Drivers', stats.driversCount],
  ] as const : [];
  return <Page hasTabs title="Dashboard" subtitle="Your operations at a glance" action={<Action label="Refresh" icon="refresh" onPress={() => setRevision(v => v + 1)} />}>
    <PageScroll>
      {error ? <State error={error} retry={() => setRevision(v => v + 1)} /> : !stats ? <State loading /> : <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {metrics.map(([label, value]) => <View key={label} style={{ width: '48%', padding: spacing.lg, borderRadius: radius.card, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.outlineVariant, gap: spacing.xs }}>
          <AppText roleStyle="caption" tone="secondary">{label}</AppText>
          <AppText roleStyle="metric">{value}</AppText>
        </View>)}
      </View>}
      <AppText roleStyle="section" accessibilityRole="header" style={{ marginTop: spacing.sm }}>Quick actions</AppText>
      {can('partners.manage') && <Tile title="Create partner" detail="Set up a store account" icon="storefront-outline" onPress={() => openSection('partners', { mode: 'create' })} />}
      {can('drivers.manage') && <Tile title="Create driver" detail="Add a delivery account" icon="car-outline" onPress={() => openSection('drivers', { mode: 'create' })} />}
      {can('catalog.read') && <Tile title="Manage niches" detail="Organize the catalog" icon="layers-outline" onPress={() => openSection('niches')} />}
    </PageScroll>
  </Page>;
}

const orderFields = 'id version date status subtotal partner { companyName avatar } delivery { status }';
const orderQuery = (details = false) => `query AdminOrders($page: Int!, $limit: Int!, $orderId: Int, $status: OrderStatus) {
  adminOrders(page: $page, limit: $limit, orderId: $orderId, status: $status) {
    total items { ${orderFields} ${details ? 'items { id nameSnapshot quantity price product { image { url } } }' : ''} }
  }
}`;
const ordersQuery = orderQuery();
const statuses = ['', 'REQUESTED', 'PARTNER_ACCEPTED', 'AWAITING_CLIENT_APPROVAL', 'CONFIRMED', 'PREPARING', 'READY', 'FULFILLMENT_STARTED', 'COMPLETED', 'CANCELLED', 'PARTNER_REJECTED'];
const readable = (value: string) => value.toLowerCase().replace(/_/g, ' ').replace(/^./, c => c.toUpperCase());

export function Orders() {
  const { colors } = useTheme();
  const bottom = useBottomSpacing(true);
  const [items, setItems] = React.useState<OrderRow[]>([]);
  const [total, setTotal] = React.useState(0);
  const [search, setSearch] = React.useState('');
  const [status, setStatus] = React.useState('');
  const [revision, setRevision] = React.useState(0);
  const [loading, setLoading] = React.useState(true);
  const [more, setMore] = React.useState(false);
  const [error, setError] = React.useState('');
  const page = React.useRef(1);
  const token = React.useRef(0);
  const busy = React.useRef(false);
  const [query, setQuery] = React.useState('');
  React.useEffect(() => { const timer = setTimeout(() => setQuery(search.trim()), 300); return () => clearTimeout(timer); }, [search]);
  useFocusEffect(React.useCallback(() => {
    const current = ++token.current;
    setLoading(true); setError(''); busy.current = false;
    if (query && !/^\d+$/.test(query)) { setItems([]); setTotal(0); setLoading(false); return; }
    void adminData.request<{ adminOrders: { items: OrderRow[]; total: number } }>(ordersQuery, {
      page: 1, limit: 20, orderId: query ? Number(query) : undefined, status: status || undefined,
    }).then(result => {
      if (current !== token.current) return;
      setItems(result.adminOrders.items); setTotal(result.adminOrders.total); page.current = 1;
    }).catch(e => { if (current === token.current) setError(errorText(e)); })
      .finally(() => { if (current === token.current) setLoading(false); });
    return () => { token.current++; };
  }, [query, status, revision]));
  const next = async () => {
    if (busy.current || loading || items.length >= total) return;
    busy.current = true; setMore(true);
    const current = token.current;
    try {
      const result = await adminData.request<{ adminOrders: { items: OrderRow[]; total: number } }>(ordersQuery, {
        page: page.current + 1, limit: 20, orderId: query ? Number(query) : undefined, status: status || undefined,
      });
      if (current !== token.current) return;
      setItems(old => [...old, ...result.adminOrders.items]); setTotal(result.adminOrders.total); page.current++;
    } catch (e) { setError(errorText(e)); } finally { busy.current = false; setMore(false); }
  };
  return <Page hasTabs title="Orders" subtitle={`${total} orders`}>
    <View style={{ paddingHorizontal: spacing.lg, gap: spacing.md, paddingBottom: spacing.md }}>
      <FieldInput value={search} onChangeText={setSearch} keyboardType="number-pad" placeholder="Search by order ID" accessibilityLabel="Search by order ID" />
      <FlatList horizontal data={statuses} keyExtractor={item => item || 'all'} showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => <Pressable accessibilityRole="button" accessibilityState={{ selected: status === item }} onPress={() => setStatus(item)} style={{ marginEnd: spacing.sm, borderRadius: radius.pill, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, backgroundColor: status === item ? colors.primaryContainer : colors.surface }}>
          <AppText roleStyle="button" style={{ color: status === item ? colors.onPrimaryContainer : colors.onSurfaceVariant }}>{item ? readable(item) : 'All'}</AppText>
        </Pressable>} />
    </View>
    <FlatList data={items} keyExtractor={item => String(item.id)} contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: bottom, gap: spacing.sm }}
      onRefresh={() => setRevision(v => v + 1)} refreshing={loading && items.length > 0} onEndReached={() => void next()} onEndReachedThreshold={0.4}
      renderItem={({ item }) => <Tile title={`Order #${item.id}`} detail={`${item.partner?.companyName || 'Store'} · ${readable(item.status)}`}
        icon="receipt-outline" image={item.partner?.avatar} onPress={() => openSection('order', { id: String(item.id) })} />}
      ListEmptyComponent={<State loading={loading} error={error} empty="No orders found." retry={() => setRevision(v => v + 1)} />}
      ListFooterComponent={more ? <ActivityIndicator /> : error && items.length ? <State error={error} retry={() => setRevision(v => v + 1)} /> : undefined} />
  </Page>;
}

export function OrderDetail({ id }: { id: number }) {
  const { can } = useStaff();
  const { colors } = useTheme();
  const [order, setOrder] = React.useState<OrderRow | null>(null);
  const [board, setBoard] = React.useState<DispatchBoard | null>(null);
  const [loaded, setLoaded] = React.useState(false);
  const [error, setError] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [cancelReason, setCancelReason] = React.useState<string | null>(null);
  const [revision, setRevision] = React.useState(0);
  useFocusEffect(React.useCallback(() => {
    let active = true;
    setError('');
    void adminData.request<{ adminOrders: { items: OrderRow[] } }>(orderQuery(true), { page: 1, limit: 1, orderId: id })
      .then(result => {
        if (!active) return;
        const found = result.adminOrders.items[0] ?? null;
        setOrder(found); setLoaded(true);
        if (can('dispatch.read') && found && ['READY', 'FULFILLMENT_STARTED'].includes(found.status)) {
          void loadBoard().then(value => { if (active) setBoard(value); }).catch(e => { if (active) setError(errorText(e)); });
        }
      })
      .catch(e => { if (active) setError(errorText(e)); });

    return () => { active = false; };
  }, [id, revision, can]));
  const dispatch = board?.orders.find(item => item.orderId === id);
  const cancel = () => {
    if (!order || busy || !cancelReason?.trim()) return;
    Alert.alert('Cancel order?', 'This will cancel the order for the customer.', [
      { text: 'Keep order', style: 'cancel' },
      { text: 'Cancel order', style: 'destructive', onPress: () => {
        setBusy(true);
        void adminData.request(`mutation CancelOrder($id: Int!, $version: Int!, $reason: String!) {
          transitionOrderStatus(id: $id, expectedVersion: $version, status: CANCELLED, reason: $reason) { id }
        }`, { id, version: order.version, reason: cancelReason.trim() }).then(() => { setCancelReason(null); setRevision(v => v + 1); })
          .catch(e => setError(errorText(e))).finally(() => setBusy(false));
      } },
    ]);
  };
  const offer = (driverId: number) => {
    if (!dispatch || busy) return;
    Alert.alert('Offer delivery?', `Send order #${id} to this driver?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Offer', onPress: () => {
        setBusy(true);
        void adminData.request(`mutation Offer($deliveryId: Int!, $driverId: Int!) { adminOfferDelivery(deliveryId: $deliveryId, driverId: $driverId) { id } }`,
          { deliveryId: dispatch.deliveryId, driverId }).then(() => setRevision(v => v + 1))
          .catch(e => setError(errorText(e))).finally(() => setBusy(false));
      } },
    ]);
  };
  return <Page title={`Order #${id}`} back>
    {error && <State error={error} retry={() => setRevision(v => v + 1)} />}
    {!order && !error ? <State loading={!loaded} empty="Order not found." /> : order && <PageScroll>
      <Tile title={readable(order.status)} detail={order.partner?.companyName} icon="receipt-outline" image={order.partner?.avatar} />
      {order.items?.map(item => <Tile key={item.id} title={item.nameSnapshot || `Item #${item.id}`} detail={`Quantity ${item.quantity} · ${item.price} DZD`} icon="cube-outline" image={item.product?.image?.url} />)}
      {dispatch && <><AppText roleStyle="section" accessibilityRole="header">Delivery</AppText>
        <Tile title={dispatch.clientName} detail={dispatch.destinationAddress} icon="location-outline" />
        {can('dispatch.manage') && !dispatch.assignedDriverId && board?.drivers.filter(driver => driver.isAvailable).map(driver =>
          <Tile key={driver.userId} title={driver.name} detail="Available · Offer delivery" icon="car-outline" onPress={() => offer(driver.userId)} />)}
      </>}
      {busy && <ActivityIndicator />}
      {can('orders.manage') && !['COMPLETED', 'CANCELLED', 'PARTNER_REJECTED'].includes(order.status) &&
        (cancelReason === null ? <Action label="Cancel order" onPress={() => setCancelReason('')} /> : <>
          <FieldInput placeholder="Reason for cancellation" value={cancelReason} onChangeText={setCancelReason} />
          <Action label="Confirm cancellation" onPress={cancel} />
          <Action label="Keep order" onPress={() => setCancelReason(null)} />
        </>)}
      <Action label="Refresh" onPress={() => setRevision(v => v + 1)} />
    </PageScroll>}
  </Page>;
}



