import { ShippingZone, DeliveryOption, EstimatedDates } from '@/types/shipping';
import { shippingZones } from '@/data/shipping-zones';

export const addBusinessDays = (startDate: Date, businessDays: number): Date => {
  const date = new Date(startDate);
  let daysAdded = 0;

  while (daysAdded < businessDays) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() !== 0 && date.getDay() !== 6) {
      daysAdded++;
    }
  }

  return date;
};

export const calculateEstimatedDates = (
  stdMin: number,
  stdMax: number,
  expMin: number,
  expMax: number
): EstimatedDates => {
  const today = new Date();
  const standardDates: string[] = [];
  const expressDates: string[] = [];

  [stdMin, stdMax].forEach((days) => {
    const date = addBusinessDays(today, days);
    standardDates.push(
      date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    );
  });

  [expMin, expMax].forEach((days) => {
    const date = addBusinessDays(today, days);
    expressDates.push(
      date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    );
  });

  return { standard: standardDates, express: expressDates };
};

export const calculateDeliveryOptions = (countryCode: string): {
  options: DeliveryOption[];
  estimatedDates: EstimatedDates;
} => {
  const zone = shippingZones.find((z) => z.countries.includes(countryCode));

  if (!zone) {
    const defaultOptions: DeliveryOption[] = [
      {
        id: "standard",
        type: "standard",
        name: "Standard Shipping",
        description: "15-30 Business Days",
        price: 25,
        minDays: 15,
        maxDays: 30,
      },
      {
        id: "express",
        type: "express",
        name: "Express Shipping",
        description: "7-14 Business Days",
        price: 50,
        minDays: 7,
        maxDays: 14,
      },
    ];
    
    return {
      options: defaultOptions,
      estimatedDates: calculateEstimatedDates(15, 30, 7, 14)
    };
  }

  const options: DeliveryOption[] = [
    {
      id: "standard",
      type: "standard",
      name: "Standard Shipping",
      description: `${zone.standardDays.min}-${zone.standardDays.max} Business Days`,
      price: zone.standardPrice,
      minDays: zone.standardDays.min,
      maxDays: zone.standardDays.max,
    },
    {
      id: "express",
      type: "express",
      name: "Express Shipping",
      description: `${zone.expressDays.min}-${zone.expressDays.max} Business Days`,
      price: zone.expressPrice,
      minDays: zone.expressDays.min,
      maxDays: zone.expressDays.max,
    },
  ];

  return {
    options,
    estimatedDates: calculateEstimatedDates(
      zone.standardDays.min,
      zone.standardDays.max,
      zone.expressDays.min,
      zone.expressDays.max
    )
  };
};