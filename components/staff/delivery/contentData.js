import DriverDashboard from "./dashboard/DriverDashboard";
import WaitingDeliveries from "./deliveries/WaitingDeliveries";
import CompletedDeliveries from "./deliveries/CompletedDeliveries";
import DriverAccountDetails from "./profile/DriverAccountDetails";

export const contentData = {
    dashboard: {
      content: <DriverDashboard />,
    },

    deliveries: {
      content: <WaitingDeliveries />,
      dropdown: {
        waitingDeliveries: {
          content: <WaitingDeliveries />,
        },
        completedDeliveries: {
          content: <CompletedDeliveries />,
        },
      },
    },

  
  
    profile: {
      content: <DriverAccountDetails />,
    },
  };