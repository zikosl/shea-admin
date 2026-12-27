import React from 'react';
import { staffApi, type Assignment, type MemberInput, type RoleInput, type StaffMember, type StaffRole } from './staff-api';

export function useStaffWorkspace() {
  const [roles, setRoles] = React.useState<StaffRole[]>([]);
  const [members, setMembers] = React.useState<StaffMember[]>([]);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState('');
  const [role, setRole] = React.useState<RoleInput | null>(null);
  const [member, setMember] = React.useState<MemberInput | null>(null);
  const [scopes, setScopes] = React.useState<Record<string, { partners: string; cities: string }>>({});
  const run = async (task: () => Promise<void>) => {
    setBusy(true); setError('');
    try { await task(); } catch (e) { setError(e instanceof Error ? e.message : 'Request failed.'); }
    finally { setBusy(false); }
  };
  const reload = async () => {
    const data = await staffApi.directory();
    setRoles(data.staffRoles); setMembers(data.staffMembers);
  };
  React.useEffect(() => { void run(reload); }, []);
  const editRole = (r?: StaffRole) => {
    setError(''); setRole(r ? { id: r.id, name: r.name, description: r.description, permissions: [...r.permissions] }
      : { name: '', description: '', permissions: [] });
  };
  const editMember = (m?: StaffMember) => {
    setError('');
    setMember(m ? { id: m.id, firstname: m.firstname, lastname: m.lastname, active: m.active, assignments: m.assignments.map(a => ({ ...a })) }
      : { email: '', password: '', firstname: '', lastname: '', active: true, assignments: [] });
    setScopes(Object.fromEntries((m?.assignments ?? []).map(a => [a.roleId, { partners: a.partnerIds.join(', '), cities: a.cityCodes.join(', ') }])));
  };
  const toggleRole = (id: string) => {
    if (!member) return;
    const exists = member.assignments.some(a => a.roleId === id);
    setMember({ ...member, assignments: exists ? member.assignments.filter(a => a.roleId !== id)
      : [...member.assignments, { roleId: id, partnerIds: [], cityCodes: [] }] });
  };
  const togglePermission = (p: string) => {
    if (!role) return;
    const [group, action] = p.split('.');
    let permissions = role.permissions.includes(p) ? role.permissions.filter(x => x !== p) : [...role.permissions, p];
    if (action === 'read' && !permissions.includes(p)) permissions = permissions.filter(x => !x.startsWith(group + '.'));
    if (action !== 'read' && group !== 'access' && permissions.includes(p) && !permissions.includes(group + '.read'))
      permissions.push(group + '.read');
    setRole({ ...role, permissions });
  };
  const saveRole = () => run(async () => { if (!role) return; await staffApi.saveRole(role); setRole(null); await reload(); });
  const deleteRole = (id: string) => run(async () => { await staffApi.deleteRole(id); setRole(null); await reload(); });
  const saveMember = () => run(async () => {
    if (!member) return;
    const assignments: Assignment[] = member.assignments.map(a => {
      const scope = scopes[a.roleId] ?? { partners: '', cities: '' };
      const raw = scope.partners.split(',').map(s => s.trim()).filter(Boolean);
      if (raw.some(s => !/^\d+$/.test(s) || !Number.isSafeInteger(Number(s)) || Number(s) < 1)) throw new Error('Enter valid partner IDs.');
      return { roleId: a.roleId, partnerIds: raw.map(Number), cityCodes: scope.cities.split(',').map(s => s.trim().toUpperCase()).filter(Boolean) };
    });
    await staffApi.saveMember({ ...member, assignments }); setMember(null); await reload();
  });
  return { roles, members, busy, error, role, setRole, member, setMember, scopes, setScopes, editRole, editMember,
    toggleRole, togglePermission, saveRole, deleteRole, saveMember, reload: () => run(reload) };
}
