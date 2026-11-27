export type TimelineStep = {
  step: string;
  description: string;
  time: string;
  completed: boolean;
};

export function computeOrderTimeline(status: string, createdAtStr?: string, paymentMethod?: string): TimelineStep[] {
  const createdAt = createdAtStr ? new Date(createdAtStr) : new Date();
  const options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
  const createdDateStr = createdAt.toLocaleDateString("en-IN", options);
  const deliveryDateEnd = new Date(createdAt.getTime() + 5 * 24 * 3600 * 1000);
  const deliveryDateStr = deliveryDateEnd.toLocaleDateString("en-IN", options);
  const isPrepaid = paymentMethod && (paymentMethod.toLowerCase().includes("razorpay") || paymentMethod.toLowerCase().includes("online"));

  const statusMap: Record<string, number> = {
    Confirmed: 0,
    Packed: 1,
    Shipped: 2,
    "Out for Delivery": 3,
    Delivered: 4,
  };

  if (status === "Cancelled") {
    return [
      {
        step: "Order Placed & Confirmed",
        description: "Your order was registered.",
        time: createdDateStr,
        completed: true,
      },
      {
        step: "Order Cancelled",
        description: "This order has been cancelled.",
        time: "Cancelled",
        completed: true,
      },
    ];
  }

  const level = statusMap[status] ?? 0;

  return [
    {
      step: isPrepaid ? "Order Placed & Paid" : "Order Placed & Confirmed",
      description: isPrepaid
        ? "Payment verified via Razorpay. Order registered."
        : "Your order has been verified and registered.",
      time: createdDateStr,
      completed: true,
    },
    {
      step: "Packing at Warehouse",
      description: level >= 1
        ? "Items packed at our Mumbai processing center."
        : "Items being packed at our Mumbai processing center.",
      time: level >= 1 ? "Packed" : "Expected within 24 hrs",
      completed: level >= 1,
    },
    {
      step: "Dispatched",
      description: level >= 2
        ? "Handover complete to express courier partner."
        : "Handover to express courier partner.",
      time: level >= 2 ? "In Transit" : "Within 1-2 business days",
      completed: level >= 2,
    },
    {
      step: "Out for Delivery",
      description: isPrepaid
        ? "Delivery executive is out for delivery with your prepaid package."
        : "Delivery executive will contact you for cash on delivery payment.",
      time: level >= 3 ? "Out today" : `By ${deliveryDateStr}`,
      completed: level >= 3,
    },
    {
      step: "Delivered",
      description: level >= 4
        ? "Package handed over safely."
        : "Package will be handed over safely.",
      time: level >= 4 ? "Delivered" : "Pending",
      completed: level >= 4,
    },
  ];
}
