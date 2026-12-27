import React from 'react';
import { Alert, BackHandler, Pressable, Switch, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useTheme } from 'react-native-paper';
import { adminData } from './data';
import { Action, AppText, FieldInput, Page, PageScroll, State, Tile } from './ui';
import { radius, spacing } from '@/constants/design';
import { useStaff } from './staff-context';

type Mapping = { id: string; rawStatus: string; status: string; orderTarget?: string; automatic: boolean };
type Provider = { id: number; code: string; name: string; adapter: string; active: boolean; partnerEnabled: boolean; bordereauMode: string; mappings: Mapping[] };
type Account = { id: string; label: string; active: boolean; platformBordereauEnabled: boolean; provider: { name: string } };
type Available = { reference: string; label: string; provider: string };
const query = `query DeliverySettings {
  adminDeliveryProviders { id code name adapter active partnerEnabled bordereauMode mappings { id rawStatus status orderTarget automatic } }
  adminPlatformDeliveryAccounts { id label active platformBordereauEnabled provider { name } }
  adminAvailablePlatformDeliveryAccounts { reference label provider }
}`;
const shipmentStatuses = ['PENDING', 'CREATED', 'PICKED_UP', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED', 'FAILED', 'RETURNED', 'CANCELLED', 'UNKNOWN'];
const errorText = (e: unknown) => e instanceof Error ? e.message : 'Unable to save settings.';

function Input({ label, value, onChange, editable = true }: { label: string; value: string; onChange: (v: string) => void; editable?: boolean }) {
  return <View style={{ gap: spacing.sm }}>
    <AppText roleStyle="button">{label}</AppText>
    <FieldInput value={value} editable={editable} onChangeText={onChange} accessibilityLabel={label} autoCapitalize="none" />
  </View>;
}
function Choice({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  const { colors } = useTheme();
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>{options.map(option =>
    <Pressable key={option} accessibilityRole="button" accessibilityState={{ selected: value === option }} onPress={() => onChange(option)} style={{ borderRadius: radius.control, padding: spacing.md, backgroundColor: value === option ? colors.primaryContainer : colors.surface }}>
      <AppText roleStyle="button" style={{ color: value === option ? colors.onPrimaryContainer : colors.onSurface }}>{option || 'None'}</AppText>
    </Pressable>)}</View>;
}
function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  const { colors } = useTheme();
  return <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
    <AppText>{label}</AppText><Switch accessibilityLabel={label} value={value} onValueChange={onChange} trackColor={{ true: colors.primary }} />
  </View>;
}

export function DeliverySettings() {
  const { can } = useStaff();
  const { colors } = useTheme();
  const [providers, setProviders] = React.useState<Provider[]>([]);
  const [accounts, setAccounts] = React.useState<Account[]>([]);
  const [available, setAvailable] = React.useState<Available[]>([]);
  const [provider, setProvider] = React.useState<Provider | null>(null);
  const [account, setAccount] = React.useState<Account | null>(null);
  const [mapping, setMapping] = React.useState<Mapping | null>(null);
  const [revision, setRevision] = React.useState(0);
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  useFocusEffect(React.useCallback(() => {
    let active = true;
    setLoading(true); setError('');
    void adminData.request<{ adminDeliveryProviders: Provider[]; adminPlatformDeliveryAccounts: Account[]; adminAvailablePlatformDeliveryAccounts: Available[] }>(query)
      .then(result => { if (active) { setProviders(result.adminDeliveryProviders); setProvider(previous => previous && previous.id ? result.adminDeliveryProviders.find(p => p.id === previous.id) ?? previous : previous); setAccounts(result.adminPlatformDeliveryAccounts); setAvailable(result.adminAvailablePlatformDeliveryAccounts); } })
      .catch(e => { if (active) setError(errorText(e)); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [revision]));
  const save = async (document: string, variables: object) => {
    if (saving || !can('delivery.manage')) return false;
    setSaving(true); setError('');
    try { await adminData.request(document, variables); setRevision(v => v + 1); return true; }
    catch (e) { setError(errorText(e)); return false; } finally { setSaving(false); }
  };
  const saveProvider = async () => {
    if (!provider || !provider.code.trim() || !provider.name.trim()) { setError('Enter a provider code and name.'); return; }
    const { code, name, adapter, active, partnerEnabled } = provider;
    if (await save(`mutation Save($code: String!, $name: String!, $adapter: String!, $active: Boolean!, $partnerEnabled: Boolean!) {
      saveDeliveryProvider(code: $code, name: $name, adapter: $adapter, active: $active, partnerEnabled: $partnerEnabled) { id }
    }`, { code, name, adapter, active, partnerEnabled })) setProvider(null);
  };
  const saveMapping = async () => {
    if (!provider || !mapping || !mapping.rawStatus.trim()) { setError('Enter the carrier status.'); return; }
    if (mapping.automatic && !mapping.orderTarget) { setError('Select an order status for automatic updates.'); return; }
    if (await save(`mutation Map($providerId: Int!, $rawStatus: String!, $status: String!, $orderTarget: String, $automatic: Boolean!) {
      saveDeliveryStatusMapping(providerId: $providerId, rawStatus: $rawStatus, status: $status, orderTarget: $orderTarget, automatic: $automatic) { id }
    }`, { providerId: provider.id, rawStatus: mapping.rawStatus, status: mapping.status, orderTarget: mapping.orderTarget || null, automatic: mapping.automatic })) setMapping(null);
  };
  const back = () => { if (mapping) setMapping(null); else if (provider || account) { setProvider(null); setAccount(null); } };
  useFocusEffect(React.useCallback(() => {
    if (!provider && !account) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (mapping) setMapping(null);
      else { setProvider(null); setAccount(null); }
      return true;
    });
    return () => subscription.remove();
  }, [provider, account, mapping]));
  if (!can('delivery.manage')) return <Page title="Delivery" subtitle="Providers and Shea accounts" back><PageScroll>
    {loading ? <State loading /> : error ? <State error={error} retry={() => setRevision(v => v + 1)} /> : <>
      {providers.map(p => <Tile key={p.id} title={p.name} detail={p.adapter + (p.active ? ' · Active' : ' · Disabled')} icon="navigate-outline" />)}
      {accounts.map(a => <Tile key={a.id} title={a.label} detail={a.provider.name} icon="business-outline" />)}
    </>}
  </PageScroll></Page>;
  if (provider || account) return <Page title={mapping ? 'Status mapping' : provider ? 'Provider settings' : 'Shea delivery account'} back onBack={back}>
    <PageScroll>
      <Action label="Return to delivery" onPress={back} />
      {provider && (mapping ? <>
        <Input label="Carrier status" editable={!mapping.id} value={mapping.rawStatus} onChange={rawStatus => setMapping({ ...mapping, rawStatus })} />
        <AppText roleStyle="button">Shipment status</AppText>
        <Choice options={shipmentStatuses} value={mapping.status} onChange={status => setMapping({ ...mapping, status })} />
        <AppText roleStyle="button">Shea order status</AppText>
        <Choice options={['', 'FULFILLMENT_STARTED', 'COMPLETED']} value={mapping.orderTarget || ''} onChange={orderTarget => setMapping({ ...mapping, orderTarget })} />
        <Toggle label="Update order automatically" value={mapping.automatic} onChange={automatic => setMapping({ ...mapping, automatic })} />
                <Action label="Save mapping" onPress={() => void saveMapping()} />
        {mapping.id && <Action label="Delete mapping" onPress={() => Alert.alert('Delete mapping?', mapping.rawStatus, [
          { text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: () => {
            void save(`mutation Delete($id: String!) { deleteDeliveryStatusMapping(id: $id) }`, { id: mapping.id }).then(ok => { if (ok) setMapping(null); });
          } },
        ])} />}
      </> : <>
        <Input label="Code" editable={!provider.id} value={provider.code} onChange={code => setProvider({ ...provider, code })} />
        <Input label="Name" value={provider.name} onChange={name => setProvider({ ...provider, name })} />
        <AppText roleStyle="button">Adapter</AppText>
        <Choice options={['YALIDINE', 'MANUAL']} value={provider.adapter} onChange={adapter => setProvider({ ...provider, adapter })} />
        <Toggle label="Active" value={provider.active} onChange={active => setProvider({ ...provider, active })} />
        <Toggle label="Available to partners" value={provider.partnerEnabled} onChange={partnerEnabled => setProvider({ ...provider, partnerEnabled })} />
        <Action label="Save provider" onPress={() => void saveProvider()} />
        {provider.id > 0 && <>
          <Toggle label="Carrier bordereau API" value={provider.bordereauMode === 'CARRIER_API'} onChange={enabled => {
            void save(`mutation Bordereau($id: Int!, $mode: String!) { setDeliveryBordereauSettings(providerId: $id, mode: $mode) { id } }`,
              { id: provider.id, mode: enabled ? 'CARRIER_API' : 'DISABLED' }).then(ok => { if (ok) setProvider({ ...provider, bordereauMode: enabled ? 'CARRIER_API' : 'DISABLED' }); });
          }} />
          <Tile title="Add status mapping" icon="add-outline" onPress={() => setMapping({ id: '', rawStatus: '', status: 'UNKNOWN', automatic: false })} />
          {provider.mappings.map(m => <Tile key={m.id} title={m.rawStatus} detail={`${m.status} · ${m.orderTarget || 'No order update'}`} icon="swap-horizontal-outline" onPress={() => setMapping(m)} />)}
        </>}
      </>)}
      {account && <>
        <Input label="Account label" value={account.label} onChange={label => setAccount({ ...account, label })} />
        <Toggle label="Active" value={account.active} onChange={active => setAccount({ ...account, active })} />
        <Toggle label="Bordereau enabled" value={account.platformBordereauEnabled} onChange={platformBordereauEnabled => setAccount({ ...account, platformBordereauEnabled })} />
        <Action label="Save account" onPress={() => void save(`mutation Account($id: String!, $label: String!, $active: Boolean!, $bordereauEnabled: Boolean!) {
          savePlatformDeliveryAccountSettings(id: $id, label: $label, active: $active, bordereauEnabled: $bordereauEnabled) { id }
        }`, { id: account.id, label: account.label, active: account.active, bordereauEnabled: account.platformBordereauEnabled }).then(ok => { if (ok) setAccount(null); })} />
      </>}
      {!!error && <AppText tone="error" accessibilityRole="alert">{error}</AppText>}
      {saving && <State loading />}
    </PageScroll>
  </Page>;
  return <Page title="Delivery" subtitle="Providers and Shea accounts" back>
    <PageScroll>
      {loading ? <State loading /> : error ? <State error={error} retry={() => setRevision(v => v + 1)} /> : <>
        <Action label="Add provider" icon="add" onPress={() => setProvider({ id: 0, code: '', name: '', adapter: 'MANUAL', active: true, partnerEnabled: false, bordereauMode: 'DISABLED', mappings: [] })} />
        {providers.map(p => <Tile key={p.id} title={p.name} detail={`${p.adapter} · ${p.active ? 'Active' : 'Disabled'}`} icon="navigate-outline" onPress={() => setProvider(p)} />)}
        <AppText roleStyle="section" accessibilityRole="header">Shea delivery accounts</AppText>
        {accounts.map(a => <Tile key={a.id} title={a.label} detail={a.provider.name} icon="business-outline" onPress={() => setAccount(a)} />)}
        {available.map(a => <Tile key={a.reference} title={a.label} detail={`${a.provider} · Register configured account`} icon="add-circle-outline" onPress={() => Alert.alert('Register account?', a.label, [
          { text: 'Cancel', style: 'cancel' }, { text: 'Register', onPress: () => void save(`mutation Register($reference: String!) { registerPlatformDeliveryAccount(reference: $reference) { id } }`, { reference: a.reference }) },
        ])} />)}
      </>}
    </PageScroll>
  </Page>;
}


