// import { ID } from "react-native-appwrite";
// import {
//   BOOKINGS_TABLE_ID,
//   db,
//   DB_ID,
//   LISTINGS_TABLE_ID,
//   REVIEWS_TABLE_ID,
// } from "../lib/appwrite";
// import { BookingsStatus, ListingsCategory } from "@/types/appwrite";

// const MOCK_LISTINGS = [
//   {
//     title: "Luxury 2-Bed in Victoria Island",
//     description:
//       "A stunning, modern apartment in the heart of VI. Close to top restaurants and nightlife, featuring a rooftop pool and 24/7 power.",
//     price: 150000,
//     location: "Victoria Island, Lagos",
//     latitude: 6.4281,
//     longitude: 3.4219,
//     sizeSqft: 1200,
//     bedrooms: 2,
//     rating: 4.8,
//     category: ListingsCategory.APARTMENT,
//     images: [
//       "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
//       "https://images.unsplash.com/photo-1502672260266-1c1c29408447?w=800&q=80",
//       "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
//       "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
//       "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80",
//     ],
//   },
//   {
//     title: "Cozy Lekki Phase 1 Studio",
//     description:
//       "Perfect for solo travelers or business trips. Fast WiFi, dedicated workspace, and secure estate access.",
//     price: 85000,
//     location: "Lekki Phase 1, Lagos",
//     latitude: 6.4474,
//     longitude: 3.4723,
//     sizeSqft: 450,
//     bedrooms: 1,
//     rating: 4.5,
//     category: ListingsCategory.STUDIO,
//     images: [
//       "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80",
//       "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
//       "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
//       "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
//       "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80",
//     ],
//   },
//   {
//     title: "Spacious Ikeja GRA Apartment",
//     description:
//       "Quiet, serene environment close to the airport. Includes a fully fitted kitchen and premium furnishings.",
//     price: 120000,
//     location: "Ikeja GRA, Lagos",
//     latitude: 6.5833,
//     longitude: 3.35,
//     sizeSqft: 900,
//     bedrooms: 2,
//     rating: 4.9,
//     category: ListingsCategory.APARTMENT,
//     images: [
//       "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800&q=80",
//       "https://images.unsplash.com/photo-1560184897-ae75f418493e?w=800&q=80",
//       "https://images.unsplash.com/photo-1493809842364-78817add7ff6?w=800&q=80",
//       "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
//       "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
//     ],
//   },
//   {
//     title: "Ikoyi Waterfront Penthouse",
//     description:
//       "Unobstructed views of the lagoon. Offers private elevator access, a chef's kitchen, and a massive wrap-around balcony.",
//     price: 350000,
//     location: "Ikoyi, Lagos",
//     latitude: 6.4531,
//     longitude: 3.435,
//     sizeSqft: 2500,
//     bedrooms: 3,
//     rating: 5.0,
//     category: ListingsCategory.APARTMENT,
//     images: [
//       "https://images.unsplash.com/photo-1600607687920-4e2a09be1546?w=800&q=80",
//       "https://images.unsplash.com/photo-1560448205-4d9b3e6bb6db?w=800&q=80",
//       "https://images.unsplash.com/photo-1583847268964-b28ce8f30018?w=800&q=80",
//       "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80",
//       "https://images.unsplash.com/photo-1501183638710-841dd1904471?w=800&q=80",
//     ],
//   },
//   {
//     title: "Yaba Tech Hub Studio",
//     description:
//       "Minimalist studio situated right in the heart of Yaba's tech ecosystem. Fiber internet and backup inverter included.",
//     price: 65000,
//     location: "Yaba, Lagos",
//     latitude: 6.5095,
//     longitude: 3.3711,
//     sizeSqft: 400,
//     bedrooms: 1,
//     rating: 4.3,
//     category: ListingsCategory.STUDIO,
//     images: [
//       "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
//       "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80",
//       "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
//       "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
//       "https://images.unsplash.com/photo-1560184897-ae75f418493e?w=800&q=80",
//     ],
//   },
//   {
//     title: "Surulere Family Apartment",
//     description:
//       "Large living room, family-friendly neighborhood, easy access to the National Stadium and local markets.",
//     price: 95000,
//     location: "Surulere, Lagos",
//     latitude: 6.4961,
//     longitude: 3.3485,
//     sizeSqft: 1100,
//     bedrooms: 2,
//     rating: 4.6,
//     category: ListingsCategory.APARTMENT,
//     images: [
//       "https://images.unsplash.com/photo-1502672260266-1c1c29408447?w=800&q=80",
//       "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
//       "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
//       "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80",
//       "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800&q=80",
//     ],
//   },
//   {
//     title: "Banana Island Luxury Suite",
//     description:
//       "Exclusive access to Lagos' most premium estate. Tennis courts, club house, and maximum security.",
//     price: 450000,
//     location: "Banana Island, Lagos",
//     latitude: 6.4623,
//     longitude: 3.4542,
//     sizeSqft: 1800,
//     bedrooms: 2,
//     rating: 4.9,
//     category: ListingsCategory.APARTMENT,
//     images: [
//       "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
//       "https://images.unsplash.com/photo-1493809842364-78817add7ff6?w=800&q=80",
//       "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
//       "https://images.unsplash.com/photo-1600607687920-4e2a09be1546?w=800&q=80",
//       "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80",
//     ],
//   },
//   {
//     title: "Maryland Boutique Studio",
//     description:
//       "Centrally located with quick access to the mainland and island via Ikorodu road. Beautifully decorated.",
//     price: 75000,
//     location: "Maryland, Lagos",
//     latitude: 6.5761,
//     longitude: 3.3667,
//     sizeSqft: 500,
//     bedrooms: 1,
//     rating: 4.4,
//     category: ListingsCategory.STUDIO,
//     images: [
//       "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
//       "https://images.unsplash.com/photo-1583847268964-b28ce8f30018?w=800&q=80",
//       "https://images.unsplash.com/photo-1501183638710-841dd1904471?w=800&q=80",
//       "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80",
//       "https://images.unsplash.com/photo-1560448205-4d9b3e6bb6db?w=800&q=80",
//     ],
//   },
//   {
//     title: "Festac Retro Apartment",
//     description:
//       "Spacious layout with a blend of retro and modern decor. Located in the quiet avenues of Festac Town.",
//     price: 80000,
//     location: "Festac Town, Lagos",
//     latitude: 6.4651,
//     longitude: 3.2842,
//     sizeSqft: 1000,
//     bedrooms: 2,
//     rating: 4.2,
//     category: ListingsCategory.APARTMENT,
//     images: [
//       "https://images.unsplash.com/photo-1560448205-4d9b3e6bb6db?w=800&q=80",
//       "https://images.unsplash.com/photo-1583847268964-b28ce8f30018?w=800&q=80",
//       "https://images.unsplash.com/photo-1501183638710-841dd1904471?w=800&q=80",
//       "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
//       "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
//     ],
//   },
//   {
//     title: "Gbagada Express Studio",
//     description:
//       "Ideal for commuters. Literally 2 minutes from the expressway, offering a bright and airy open-plan layout.",
//     price: 70000,
//     location: "Gbagada, Lagos",
//     latitude: 6.5519,
//     longitude: 3.3854,
//     sizeSqft: 450,
//     bedrooms: 1,
//     rating: 4.5,
//     category: ListingsCategory.STUDIO,
//     images: [
//       "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80",
//       "https://images.unsplash.com/photo-1501183638710-841dd1904471?w=800&q=80",
//       "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80",
//       "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
//       "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
//     ],
//   },
//   {
//     title: "Magodo Phase 2 Duplex",
//     description:
//       "A gorgeous 3-bedroom duplex located in a highly secured and serene part of Magodo Phase 2. Features a private driveway.",
//     price: 180000,
//     location: "Magodo, Lagos",
//     latitude: 6.6215,
//     longitude: 3.3852,
//     sizeSqft: 1600,
//     bedrooms: 3,
//     rating: 4.7,
//     category: ListingsCategory.APARTMENT,
//     images: [
//       "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
//       "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80",
//       "https://images.unsplash.com/photo-1600607687920-4e2a09be1546?w=800&q=80",
//       "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
//       "https://images.unsplash.com/photo-1493809842364-78817add7ff6?w=800&q=80",
//     ],
//   },
//   {
//     title: "Ajah Budget Apartment",
//     description:
//       "Affordable and clean space located near the Ajah Jubilee Bridge. Great for long stays with steady power supply.",
//     price: 60000,
//     location: "Ajah, Lagos",
//     latitude: 6.4667,
//     longitude: 3.5667,
//     sizeSqft: 650,
//     bedrooms: 1,
//     rating: 4.1,
//     category: ListingsCategory.APARTMENT,
//     images: [
//       "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80",
//       "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800&q=80",
//       "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
//       "https://images.unsplash.com/photo-1560184897-ae75f418493e?w=800&q=80",
//       "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
//     ],
//   },
//   {
//     title: "VGC Luxury Villa",
//     description:
//       "Sprawling villa in Victoria Garden City. Complete with a private pool, lush green gardens, and high-end marble finishings.",
//     price: 500000,
//     location: "VGC, Lagos",
//     latitude: 6.4520,
//     longitude: 3.5415,
//     sizeSqft: 3200,
//     bedrooms: 4,
//     rating: 5.0,
//     category: ListingsCategory.APARTMENT,
//     images: [
//       "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80",
//       "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
//       "https://images.unsplash.com/photo-1493809842364-78817add7ff6?w=800&q=80",
//       "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
//       "https://images.unsplash.com/photo-1600607687920-4e2a09be1546?w=800&q=80",
//     ],
//   },
//   {
//     title: "Oniru Ocean View Flat",
//     description:
//       "Wake up to the sound of the ocean. This sleek, modern flat offers floor-to-ceiling windows and premium smart home features.",
//     price: 220000,
//     location: "Oniru, Lagos",
//     latitude: 6.4320,
//     longitude: 3.4450,
//     sizeSqft: 1400,
//     bedrooms: 2,
//     rating: 4.8,
//     category: ListingsCategory.APARTMENT,
//     images: [
//       "https://images.unsplash.com/photo-1502672260266-1c1c29408447?w=800&q=80",
//       "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
//       "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
//       "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
//       "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80",
//     ],
//   },
//   {
//     title: "Opebi Executive Suite",
//     description:
//       "A premium suite tailored for executives working around Ikeja. Features a private lounge area and daily housekeeping service.",
//     price: 130000,
//     location: "Opebi, Lagos",
//     latitude: 6.5950,
//     longitude: 3.3550,
//     sizeSqft: 800,
//     bedrooms: 1,
//     rating: 4.6,
//     category: ListingsCategory.STUDIO,
//     images: [
//       "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80",
//       "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
//       "https://images.unsplash.com/photo-1583847268964-b28ce8f30018?w=800&q=80",
//       "https://images.unsplash.com/photo-1501183638710-841dd1904471?w=800&q=80",
//       "https://images.unsplash.com/photo-1560448205-4d9b3e6bb6db?w=800&q=80",
//     ],
//   }
// ];

// const getDateString = (daysOffset: number) => {
//   const date = new Date();
//   date.setDate(date.getDate() + daysOffset);
//   return date.toISOString();
// };

// export const seedDatabase = async (currentUserId: string) => {
//   // 1. Hard Sanity Check
//   if (!DB_ID || !LISTINGS_TABLE_ID || !BOOKINGS_TABLE_ID || !REVIEWS_TABLE_ID) {
//     throw new Error(
//       "❌ Missing Environment Variables! Stop the server and run `npx expo start -c`.",
//     );
//   }

//   try {
//     console.log("Starting comprehensive database seed...");

//     for (let i = 0; i < MOCK_LISTINGS.length; i++) {
//       const listingData = MOCK_LISTINGS[i];

//       // 2. Create Listing
//       const listing = await db.createRow({
//         databaseId: DB_ID,
//         tableId: LISTINGS_TABLE_ID,
//         rowId: ID.unique(),
//         data: {
//           ...listingData,
//           ownerId: currentUserId,
//         },
//       });
//       console.log(`✅ Created Listing: ${listingData.title}`);

//       // 3. Create a COMPLETED Booking (Past)
//       const pastBooking = await db.createRow({
//         databaseId: DB_ID,
//         tableId: BOOKINGS_TABLE_ID,
//         rowId: ID.unique(),
//         data: {
//           userId: currentUserId,
//           listingId: listing.$id,
//           startDate: getDateString(-10),
//           endDate: getDateString(-7),
//           amount: listingData.price * 3,
//           paidAt: getDateString(-11),
//           status: BookingsStatus.COMPLETED,
//         },
//       });

//       // 4. Create a Review for that Completed Booking
//       await db.createRow({
//         databaseId: DB_ID,
//         tableId: REVIEWS_TABLE_ID,
//         rowId: ID.unique(),
//         data: {
//           listingId: listing.$id,
//           userId: currentUserId,
//           bookingId: pastBooking.$id,
//           rating: listingData.rating > 4.5 ? 5 : 4,
//           comment: `Great stay at this ${listingData.category}! The location in ${listingData.location.split(",")[0]} was perfect.`,
//         },
//       });

//       // 5. Create an Upcoming Booking
//       const isConfirmed = i % 2 === 0;
//       await db.createRow({
//         databaseId: DB_ID,
//         tableId: BOOKINGS_TABLE_ID,
//         rowId: ID.unique(),
//         data: {
//           userId: currentUserId,
//           listingId: listing.$id,
//           startDate: getDateString(5),
//           endDate: getDateString(8),
//           amount: listingData.price * 3,
//           paidAt: isConfirmed ? getDateString(-1) : null,
//           status: isConfirmed
//             ? BookingsStatus.CONFIRMED
//             : BookingsStatus.PENDING,
//         },
//       });
//     }

//     console.log("🎉 Database seeding complete!");
//   } catch (error) {
//     console.error("❌ Seeding failed:", error);
//     throw error;
//   }
// };
