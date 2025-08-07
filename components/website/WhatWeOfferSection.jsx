import React from "react";
import WhatWeOfferMeals from "./WhatWeOfferMeals";
import WhatWeOfferDelivery from "./WhatWeOfferDelivery";
import WhatWeOfferForYou from "./WhatWeOfferForYou";

export default function WhatWeOfferSection() {
  return (
    <div className="mt-16 flex flex-col gap-8 items-center justify-center">
      {/* WhatWeOfferForYou component */}
      <WhatWeOfferForYou />

      {/* Flex container for meals and delivery, stacked on mobile and side-by-side on larger screens */}
      <div className="flex flex-col gap-8 sm:flex-row sm:gap-8 w-full justify-center">
        <WhatWeOfferMeals />
        <WhatWeOfferDelivery />
      </div>
    </div>
  );
}
