import React from 'react';
import { Alert, Pressable, Share, Switch, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { radius, spacing } from '@/constants/design';
import { useStaff } from './staff-context';
import { staffApi, type AuditEvent } from './staff-api';
import { useStaffWorkspace } from './staff-workspace';
import { useScopeOptions, toggleScopeValue } from './staff-scope';
import { Action, AppText, FieldInput, Page, PageScroll, State, Tile } from './ui';

function Check({ label, checked, onPress }: { label: string; checked: boolean; onPress: () => void }) {
  const { colors } = useTheme();
  return <Pressable accessibilityRole="checkbox" accessibilityState={{ checked }} onPress={onPress}
    style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm }}>
    <View style={{ width: 22, height: 22, borderRadius: 5, borderWidth: 1, borderColor: colors.primary,
      backgroundColor: checked ? colors.primary : colors.surface, alignItems: 'center', justifyContent: 'center' }}>
      {checked && <AppText style={{ color: colors.onPrimary }}>✓</AppText>}
    </View><AppText>{label}</AppText>
  </Pressable>;
}
function ScopePicker({ value, onChange }: { value: { partners: string; cities: string }; onChange: (value: { partners: string; cities: string }) => void }) {
  const scope = useScopeOptions();
  const selected = value.partners.split(',').map(v => v.trim()).filter(Boolean);
  const cities = value.cities.split(',').map(v => v.trim()).filter(Boolean);
  return <View style={{ gap: spacing.sm }}>
    <AppText roleStyle="caption" tone="secondary">Optional scope. No selection means all orders. Partner and city restrictions apply together.</AppText>
    <AppText roleStyle="label">Partners</AppText>
    <FieldInput placeholder="Search partners" value={scope.search} onChangeText={scope.setSearch} />
    {selected.map(id => <Check key={id} label={scope.options.partners.find(p => String(p.userId) === id)?.companyName ?? 'Partner #' + id}
      checked onPress={() => onChange({ ...value, partners: toggleScopeValue(value.partners, id) })} />)}
    {scope.options.partners.filter(p => !selected.includes(String(p.userId))).map(p => <Check key={p.userId} label={p.companyName} checked={false}
      onPress={() => onChange({ ...value, partners: toggleScopeValue(value.partners, String(p.userId)) })} />)}
    {scope.busy && <State loading />}{scope.error ? <AppText tone="error">{scope.error}</AppText> : null}
    {scope.options.hasMore && <Action label="Load more partners" onPress={scope.more} />}
    <AppText roleStyle="label">Cities</AppText>
    {cities.filter(code => !scope.options.cities.some(c => c.code === code)).map(code => <Check key={code} label={code} checked
      onPress={() => onChange({ ...value, cities: toggleScopeValue(value.cities, code) })} />)}
    {scope.options.cities.map(c => <Check key={c.code} label={c.name} checked={cities.includes(c.code)}
      onPress={() => onChange({ ...value, cities: toggleScopeValue(value.cities, c.code) })} />)}
  </View>;
}
export function TeamAccess() {
  const w = useStaffWorkspace();
  const { userId, availablePermissions, owner } = useStaff();
  const [tab, setTab] = React.useState<'staff' | 'roles'>('staff');
  const { colors } = useTheme();
  const groups = [...new Set(availablePermissions.map(p => p.split('.')[0]))];
  const role = w.role, member = w.member;
  return <Page title={role ? 'Edit role' : member ? (member.id ? 'Edit staff' : 'Add staff') : 'Team access'} back
    onBack={role || member ? () => { w.setRole(null); w.setMember(null); } : undefined}>
    <PageScroll>
      {w.error ? <AppText tone="error">{w.error}</AppText> : null}
      {role ? <>
        <FieldInput placeholder="Role name" value={role.name} onChangeText={name => w.setRole({ ...role, name })} />
        <FieldInput placeholder="Description" value={role.description} onChangeText={description => w.setRole({ ...role, description })} />
        <AppText roleStyle="section">Permissions</AppText>
        {groups.map(group => <View key={group} style={{ backgroundColor: colors.surface, borderRadius: radius.card, padding: spacing.md }}>
          <AppText roleStyle="label">{group[0].toUpperCase() + group.slice(1)}</AppText>
          {availablePermissions.filter(p => p.startsWith(group + '.')).map(p =>
            <Check key={p} label={p.split('.')[1]} checked={role.permissions.includes(p)} onPress={() => w.togglePermission(p)} />)}
        </View>)}
        <Action label={w.busy ? 'Saving…' : 'Save role'} onPress={() => { if (!w.busy) void w.saveRole(); }} />
        {role.id && <Action label="Delete role" onPress={() => Alert.alert('Delete role?', 'Only unused roles can be deleted.', [
          { text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: () => void w.deleteRole(role.id!) },
        ])} />}
      </> : member ? <>
        <FieldInput placeholder="First name" value={member.firstname} onChangeText={firstname => w.setMember({ ...member, firstname })} />
        <FieldInput placeholder="Last name" value={member.lastname} onChangeText={lastname => w.setMember({ ...member, lastname })} />
        {!member.id && <>
          <FieldInput placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={member.email} onChangeText={email => w.setMember({ ...member, email })} />
          <FieldInput placeholder="Password, at least 12 characters" secureTextEntry value={member.password} onChangeText={password => w.setMember({ ...member, password })} />
        </>}
        {member.id && <FieldInput placeholder="New password, optional" secureTextEntry value={member.password ?? ''} onChangeText={password => w.setMember({ ...member, password })} />}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <AppText>Active account</AppText><Switch value={member.active} onValueChange={active => w.setMember({ ...member, active })} />
        </View>
        <AppText roleStyle="section">Assigned roles</AppText>
        {w.roles.filter(r => (!r.system || owner) && (r.system || r.permissions.every(p => availablePermissions.includes(p)))).map(r => {
          const selected = member.assignments.some(a => a.roleId === r.id);
          const scope = w.scopes[r.id] ?? { partners: '', cities: '' };
          return <View key={r.id}>
            <Check label={r.name} checked={selected} onPress={() => w.toggleRole(r.id)} />
            {selected && r.permissions.length === 1 && r.permissions[0] === 'orders.read' &&
              <ScopePicker value={scope} onChange={value => w.setScopes({ ...w.scopes, [r.id]: value })} />}
          </View>;
        })}
        <Action label={w.busy ? 'Saving…' : 'Save staff'} onPress={() => { if (!w.busy) void w.saveMember(); }} />
      </> : <>
        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          <Action label="Staff" onPress={() => setTab('staff')} /><Action label="Roles" onPress={() => setTab('roles')} />
        </View>
        <AppText tone="secondary">{tab === 'staff' ? 'Manage staff accounts and their role assignments.' : 'Create roles with the permissions your team needs.'}</AppText>
        <Action label={tab === 'staff' ? 'Add staff' : 'Create role'} onPress={() => tab === 'staff' ? w.editMember() : w.editRole()} />
        {tab === 'staff' ? w.members.map(m => {
          const editable = m.id !== userId && (owner || m.assignments.every(a => {
            const r = w.roles.find(role => role.id === a.roleId);
            return r && !r.system && r.permissions.every(p => availablePermissions.includes(p));
          }));
          return <Tile key={m.id} title={m.firstname + ' ' + m.lastname}
            detail={m.email + (m.active ? '' : ' · Disabled')} icon="person-outline" onPress={editable ? () => w.editMember(m) : undefined} />;
        }) : w.roles.map(r => <Tile key={r.id} title={r.name} detail={r.system ? 'Protected system role' : r.permissions.join(', ')}
          icon="shield-outline" onPress={r.system || !r.permissions.every(p => availablePermissions.includes(p)) ||
            (!owner && w.members.find(m => m.id === userId)?.assignments.some(a => a.roleId === r.id)) ? undefined : () => w.editRole(r)} />)}
        {w.busy && <State loading />}
      </>}
    </PageScroll>
  </Page>;
}

export function ActivityLog() {
  const { can } = useStaff();
  const [items, setItems] = React.useState<AuditEvent[]>([]);
  const [cursor, setCursor] = React.useState<string | null>(null);
  const [action, setAction] = React.useState('');
  const [entity, setEntity] = React.useState('');
  const [error, setError] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [expanded, setExpanded] = React.useState('');
  const load = async (next = false, initial = false) => {
    setBusy(true); setError('');
    try {
      const page = await staffApi.audit({ limit: 30, ...(next && cursor ? { cursor } : {}),
        ...(!initial && action.trim() ? { action: action.trim() } : {}), ...(!initial && entity.trim() ? { entity: entity.trim() } : {}) });
      setItems(old => next ? [...old, ...page.items] : page.items); setCursor(page.nextCursor);
    } catch (e) { setError(e instanceof Error ? e.message : 'Unable to load activity.'); }
    finally { setBusy(false); }
  };
  React.useEffect(() => { void load(false, true); }, []);
  const exportLog = async () => {
    setBusy(true); setError('');
    try {
      let next: string | null = null; const rows: AuditEvent[] = [];
      do {
        const page = await staffApi.audit({ limit: 1000, ...(next ? { cursor: next } : {}),
          ...(action.trim() ? { action: action.trim() } : {}), ...(entity.trim() ? { entity: entity.trim() } : {}) }, true);
        rows.push(...page.items); next = page.nextCursor;
      } while (next && rows.length < 10000);
      const csv = (v: unknown) => '"' + String(v ?? '').replace(/^[=+@-]/, "'$&").replace(/"/g, '""') + '"';
      await Share.share({ message: ['Time,Actor,Action,Entity,Target,Details', ...rows.map(r =>
        [r.createdAt, r.actorId, r.action, r.entity, r.entityId, r.details].map(csv).join(','))].join('\n') });
    } catch (e) { setError(e instanceof Error ? e.message : 'Export failed.'); } finally { setBusy(false); }
  };
  return <Page title="Activity log" subtitle="Administrative events" back><PageScroll>
    <FieldInput placeholder="Action" value={action} onChangeText={setAction} autoCapitalize="characters" />
    <FieldInput placeholder="Entity" value={entity} onChangeText={setEntity} />
    <Action label="Apply filters" onPress={() => { if (!busy) void load(); }} />
    {can('audit.export') && <Action label="Share CSV" onPress={() => { if (!busy) void exportLog(); }} />}
    {error ? <AppText tone="error">{error}</AppText> : null}
    {items.map(r => <View key={r.id}>
      <Tile title={r.action} detail={new Date(r.createdAt).toLocaleString() + ' · ' + r.entity + (r.actorId ? ' · Staff #' + r.actorId : '')}
        icon="time-outline" onPress={() => setExpanded(expanded === r.id ? '' : r.id)} />
      {expanded === r.id && <AppText selectable roleStyle="caption">{r.details}</AppText>}
    </View>)}
    {busy && <State loading />}{!busy && !items.length && <State empty="No activity found." />}
    {cursor && <Action label="Load more" onPress={() => { if (!busy) void load(true); }} />}
  </PageScroll></Page>;
}
