export const ADMIN_DASHBOARD_STATS = `query Dashboard {
  adminDashboardStats { today { orders } totalOrders pendingDeliveries partnersCount driversCount nichesCount pendingProductRequests }
}`;
