import { adminData } from './data';

export type StaffAccess = { userId: number; owner: boolean; permissions: string[]; availablePermissions: string[] };
export type StaffRole = { id: string; name: string; description: string; system: boolean; permissions: string[] };
export type Assignment = { roleId: string; partnerIds: number[]; cityCodes: string[] };
export type StaffMember = { id: number; email: string; firstname: string; lastname: string; active: boolean; assignments: Assignment[] };
export type AuditEvent = { id: string; actorId: number | null; action: string; entity: string; entityId: string | null; createdAt: string; details: string };
export type AuditPage = { nextCursor: string | null; items: AuditEvent[] };
export type RoleInput = { id?: string; name: string; description: string; permissions: string[] };
export type MemberInput = { id?: number; email?: string; password?: string; firstname: string; lastname: string; active: boolean; assignments: Assignment[] };
export type AuditFilter = { cursor?: string; action?: string; entity?: string; actorId?: number; limit?: number };
export type ScopeOptions = { partners: { userId: number; companyName: string }[]; cities: { code: string; name: string }[]; hasMore: boolean };
export const scopeDocument = 'query Scope($search: String, $page: Int) { staffScopeOptions(search: $search, page: $page) { partners { userId companyName } cities { code name } hasMore } }';

export const accessDocument = 'query StaffAccess { myStaffAccess { userId owner permissions availablePermissions } }';
export const rolesDocument = 'query StaffDirectory { staffRoles { id name description system permissions } staffMembers { id email firstname lastname active assignments { roleId partnerIds cityCodes } } }';
export const saveRoleDocument = 'mutation SaveRole($id: String, $name: String!, $description: String, $permissions: [String!]!) { saveStaffRole(id: $id, name: $name, description: $description, permissions: $permissions) { id name description system permissions } }';
export const deleteRoleDocument = 'mutation DeleteRole($id: String!) { deleteStaffRole(id: $id) }';
export const saveMemberDocument = 'mutation SaveMember($id: Int, $email: String, $password: String, $firstname: String!, $lastname: String!, $active: Boolean!, $assignments: [StaffAssignmentInput!]!) { saveStaffMember(id: $id, email: $email, password: $password, firstname: $firstname, lastname: $lastname, active: $active, assignments: $assignments) }';
export const auditDocument = (exporting = false) => `query Audit($cursor: String, $action: String, $entity: String, $actorId: Int, $limit: Int) { ${exporting ? 'exportStaffAuditEvents' : 'staffAuditEvents'}(cursor: $cursor, action: $action, entity: $entity, actorId: $actorId, limit: $limit) { nextCursor items { id actorId action entity entityId createdAt details } } }`;
export const staffApi = {
  scope: async (search: string, page: number) => (await adminData.request<{ staffScopeOptions: ScopeOptions }>(scopeDocument, { search, page })).staffScopeOptions,
  access: async () => (await adminData.request<{ myStaffAccess: StaffAccess }>(accessDocument)).myStaffAccess,
  directory: () => adminData.request<{ staffRoles: StaffRole[]; staffMembers: StaffMember[] }>(rolesDocument),
  saveRole: (input: RoleInput) => adminData.request<{ saveStaffRole: StaffRole }>(saveRoleDocument, input),
  deleteRole: (id: string) => adminData.request(deleteRoleDocument, { id }),
  saveMember: (input: MemberInput) => adminData.request(saveMemberDocument, input),
  audit: async (filter: AuditFilter, exporting = false) => {
    const data = await adminData.request<{ staffAuditEvents?: AuditPage; exportStaffAuditEvents?: AuditPage }>(auditDocument(exporting), filter);
    return (exporting ? data.exportStaffAuditEvents : data.staffAuditEvents)!;
  },
};
