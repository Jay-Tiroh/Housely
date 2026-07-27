// import { seedDatabase } from "@/api/seed";
// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   ActivityIndicator,
//   Alert,
//   StyleSheet,
// } from "react-native";
// // Make sure to adjust this import path to match where you saved the seed script


// interface SeedButtonProps {
//   currentUserId: string;
// }

// const SeedButton: React.FC<SeedButtonProps> = ({ currentUserId }) => {
//   const [isSeeding, setIsSeeding] = useState(false);

//   const handleSeed = async () => {
//     if (!currentUserId) {
//       Alert.alert("Missing Data", "A valid User ID is required to seed.");
//       return;
//     }

//     // Confirm before running to prevent accidental clicks
//     Alert.alert(
//       "Seed Database",
//       "Are you sure? This will add 15 mock listings and associated bookings/reviews to your Appwrite project.",
//       [
//         { text: "Cancel", style: "cancel" },
//         {
//           text: "Proceed",
//           style: "destructive",
//           onPress: async () => {
//             setIsSeeding(true);
//             try {
//               await seedDatabase(currentUserId);
//               Alert.alert("Success", "🎉 Database has been seeded successfully!");
//             } catch (error: any) {
//               Alert.alert(
//                 "Seeding Failed",
//                 error?.message || "Check your console for more details."
//               );
//             } finally {
//               setIsSeeding(false);
//             }
//           },
//         },
//       ]
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <TouchableOpacity
//         style={[styles.button, isSeeding && styles.buttonDisabled]}
//         onPress={handleSeed}
//         disabled={isSeeding}
//         activeOpacity={0.8}
//       >
//         {isSeeding ? (
//           <View style={styles.loadingContainer}>
//             <ActivityIndicator color="#ffffff" size="small" />
//             <Text style={styles.loadingText}>Seeding...</Text>
//           </View>
//         ) : (
//           <Text style={styles.buttonText}>Seed Appwrite Database</Text>
//         )}
//       </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     alignItems: "center",
//   },
//   button: {
//     backgroundColor: "#2563EB", // A clean, standard blue
//     paddingVertical: 14,
//     paddingHorizontal: 24,
//     borderRadius: 8,
//     minWidth: 200,
//     alignItems: "center",
//     justifyContent: "center",
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   buttonDisabled: {
//     backgroundColor: "#93C5FD", // Lighter blue for disabled state
//   },
//   buttonText: {
//     color: "#FFFFFF",
//     fontSize: 16,
//     fontWeight: "600",
//   },
//   loadingContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 8,
//   },
//   loadingText: {
//     color: "#FFFFFF",
//     fontSize: 16,
//     fontWeight: "600",
//     marginLeft: 8,
//   },
// });

// export default SeedButton;
