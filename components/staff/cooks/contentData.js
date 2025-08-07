import CookDashboard from "./dashboard/CookDashboard";
import WaitList from "./orders/WaitList";
import CompleteOrders from "./orders/CompleteOrders";
import CookAccountDetails from "./profile/CookAccountDetails";



export const contentData = {
    dashboard: {
      content: <CookDashboard />,
    },

    orders: {
      content: <WaitList />,
      dropdown: {
        waitingList: {
          content: <WaitList />,
        },
        completedOrders: {
          content: <CompleteOrders />,
        },
      },
    },

  
  
    profile: {
      content: <CookAccountDetails />,
    },

  };