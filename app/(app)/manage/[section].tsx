import { useLocalSearchParams } from 'expo-router';
import { isSection } from '@/features/admin/data';
import { EntryForm, ManagementList } from '@/features/admin/manage';
import { OrderDetail } from '@/features/admin/operations';
import { DeliverySettings } from '@/features/admin/delivery';
import { Page, State } from '@/features/admin/ui';
import { ActivityLog, TeamAccess } from '@/features/admin/staff-screens';
import { useStaff } from '@/features/admin/staff-context';

export default function ManageScreen() {
  const { section, mode, id, nicheId } = useLocalSearchParams<{ section: string; mode?: string; id?: string; nicheId?: string }>();
  const { can } = useStaff();
  const permission = section === 'access' ? 'access.manage' : section === 'audit' ? 'audit.read'
    : section === 'order' ? 'orders.read' : section === 'delivery' ? 'delivery.read'
    : section === 'partners' ? 'partners.read' : section === 'drivers' ? 'drivers.read' : 'catalog.read';
  if (!can(permission) || ((mode === 'create' || mode === 'edit') && !can(permission.replace('.read', '.manage'))))
    return <Page title="Access unavailable" back><State empty="Your role does not allow this action." /></Page>;
  if (section === 'access') return <TeamAccess />;
  if (section === 'audit') return <ActivityLog />;
  if (section === 'order' && id) return <OrderDetail id={Number(id)} />;
  if (section === 'delivery') return <DeliverySettings />;
  if (!isSection(section)) return <Page title="Page unavailable" back><State empty="This section could not be found." /></Page>;
  if (mode === 'create' || (mode === 'edit' && id)) return <EntryForm section={section} id={mode === 'edit' ? Number(id) : undefined} nicheId={nicheId ? Number(nicheId) : undefined} />;
  return <ManagementList section={section} nicheId={nicheId ? Number(nicheId) : undefined} />;
}
