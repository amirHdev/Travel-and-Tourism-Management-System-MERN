import mongoose from "mongoose";
import dotenv from "dotenv";
import Package from "../models/package.model.js";

dotenv.config();

const samplePackages = [
  {
    packageName: "Istanbul Weekend",
    packageDescription: "Quick city break with food + markets + old town.",
    packageDestination: "Istanbul, Turkey",
    packageDays: 3,
    packageNights: 2,
    packageAccommodation: "3-star hotel",
    packageTransportation: "Airport transfer + metro pass",
    packageMeals: "Breakfast included",
    packageActivities: "Old city walk, Grand Bazaar, Bosphorus ferry",
    packagePrice: 320,
    packageDiscountPrice: 290,
    packageOffer: true,
    packageRating: 4.9,
    packageTotalRatings: 214,
    packageImages: [
      "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1200&q=60",
    ],
  },
  {
    packageName: "Dubai Highlights",
    packageDescription: "Modern skyline, desert, and a bit of luxury.",
    packageDestination: "Dubai, UAE",
    packageDays: 4,
    packageNights: 3,
    packageAccommodation: "4-star hotel",
    packageTransportation: "Airport transfer",
    packageMeals: "Breakfast included",
    packageActivities: "Desert safari, city tour, marina cruise",
    packagePrice: 680,
    packageDiscountPrice: 610,
    packageOffer: false,
    packageRating: 4.7,
    packageTotalRatings: 162,
    packageImages: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=60",
    ],
  },
  {
    packageName: "Bali Relax",
    packageDescription: "Beach, temples, and downtime.",
    packageDestination: "Bali, Indonesia",
    packageDays: 6,
    packageNights: 5,
    packageAccommodation: "Resort",
    packageTransportation: "Airport transfer",
    packageMeals: "Breakfast included",
    packageActivities: "Temple visit, beach day, rice terrace tour",
    packagePrice: 900,
    packageDiscountPrice: 820,
    packageOffer: true,
    packageRating: 4.3,
    packageTotalRatings: 98,
    packageImages: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=60",
    ],
  },
  {
    packageName: "Paris Classic",
    packageDescription: "Museums, cafés, and city views.",
    packageDestination: "Paris, France",
    packageDays: 5,
    packageNights: 4,
    packageAccommodation: "3-star hotel",
    packageTransportation: "Metro pass",
    packageMeals: "Breakfast included",
    packageActivities: "Louvre area, Seine walk, Eiffel view",
    packagePrice: 1050,
    packageDiscountPrice: 999,
    packageOffer: false,
    packageRating: 4.8,
    packageTotalRatings: 301,
    packageImages: [
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=60",
    ],
  },
  {
    packageName: "Cappadocia Balloons",
    packageDescription: "One of the best sunrise views you can get.",
    packageDestination: "Cappadocia, Turkey",
    packageDays: 2,
    packageNights: 1,
    packageAccommodation: "Cave hotel",
    packageTransportation: "Local transfer",
    packageMeals: "Breakfast included",
    packageActivities: "Hot air balloon, viewpoint tour",
    packagePrice: 480,
    packageDiscountPrice: 440,
    packageOffer: true,
    packageRating: 4.95,
    packageTotalRatings: 412,
    packageImages: [
      "https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=1200&q=60",
    ],
  },
];

const run = async () => {
  const mongoUrl = process.env.MONGO_URL;
  if (!mongoUrl) {
    console.error("Missing MONGO_URL");
    process.exit(1);
  }

  const force = process.argv.includes("--force");

  await mongoose.connect(mongoUrl);

  const existingCount = await Package.countDocuments();
  if (existingCount > 0 && !force) {
    console.log(
      `Packages already exist (${existingCount}). Re-run with --force to re-seed.`
    );
    await mongoose.disconnect();
    return;
  }

  if (force) {
    await Package.deleteMany({});
  }

  const inserted = await Package.insertMany(samplePackages);
  console.log(`Seeded ${inserted.length} packages.`);

  await mongoose.disconnect();
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

