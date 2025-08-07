import CookDashboard from "./dashboard/SupplierDashboard";
import PendingOrders from "./orders/PendingOrders";
import DeliveredOrders from "./orders/DeliveredOrders";
import SupplierAccountDetails from "./profile/SupplierAccountDetails";

export const contentData = {
    dashboard: {
      content: <CookDashboard />,
    },

    orders: {
      content: <PendingOrders />,
      dropdown: {
        pendingDeliveries: {
          content:<PendingOrders />,
        },
        deliveredOrders: {
          content: <DeliveredOrders />,
        },
      },
    },

  
  
    profile: {
      content: <SupplierAccountDetails />,
    },

    
  };