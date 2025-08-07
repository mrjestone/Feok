import ClientsAccounts from "./clients/ClientsAccounts";
import AdminDashboard from "./dashboard/AdminDashboard";
import MealsManagement from "./meals/MealsManagement";
import ApprovedOrders from "./orders/ApprovedOrders";
import CompletedOrders from "./orders/CompletedOrders";
import DeclinedOrders from "./orders/DeclinedOrders";
import RecievedOrders from "./orders/RecievedOrders";
import AdminProfileDetails from "./profile/AdminProfileDetails";
import DeliverySessionManagement from "./sessions/DeliverySessionManagement";
import StaffMbembers from "./staff/StaffMembers";

export const contentData = {
  dashboard: {
    content: <AdminDashboard />,
  },

  orders: {
    content: <RecievedOrders />,
    dropdown: {
      recievedOrders: {
        content: <RecievedOrders />,
      },
      approvedOrders: {
        content: <ApprovedOrders />,
      },
      completedOrders: {
        content: <CompletedOrders />,
      },
      declinedOrders: {
        content: <DeclinedOrders />,
      },
    },
  },

  staff: {
    content: <StaffMbembers />,
  },
  clients: {
    content: <ClientsAccounts />,
  },
  meals: {
    content: <MealsManagement />,
  },
  sessions: {
    content: <DeliverySessionManagement />,
  },

  profile: {
    content: <AdminProfileDetails />,
  },

};
