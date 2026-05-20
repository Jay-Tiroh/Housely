import { account } from "@/lib/appwrite";
import {
  createProfile,
  fetchProfile,
  loginUser,
  logoutUser,
  updateProfile,
} from "@/lib/userService";
import type { UserProfile } from "@/store/userStore";
import { useUserStore } from "@/store/userStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ID } from "react-native-appwrite";

export function useAuth() {
  const { user, setUser } = useUserStore();
  const queryClient = useQueryClient();

  const loginMutation = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      loginUser(email, password),
    onSuccess: async (authUser) => {
      const profile = await fetchProfile(authUser.$id);
      setUser(profile); // puts it in Zustand → available everywhere instantly
    },
    onError: (error) => console.error("Login failed:", error),
  });

  const registerMutation = useMutation({
    mutationFn: async ({
      email,
      password,
      username,
    }: {
      email: string;
      password: string;
      username: string;
    }) => {
      // 1. Create the Appwrite auth user
      const newUser = await account.create(
        ID.unique(),
        email,
        password,
        username,
      );
      // 2. Create their profile document in the database
      await createProfile(newUser.$id, email, username);
      // 3. Log them in
      await loginUser(email, password);
      return newUser;
    },
    onSuccess: async (newUser) => {
      const profile = await fetchProfile(newUser.$id);
      setUser(profile);
    },
    onError: (error) => console.error("Registration failed:", error),
  });

  const logoutMutation = useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      setUser(null);
      queryClient.clear(); // wipe cached data so next user starts fresh
    },
  });

  const updateProfileMutation = useMutation({
    mutationFn: (
      data: Partial<
        Pick<UserProfile, "username" | "avatar" | "fullName" | "dateOfBirth">
      >,
    ) => updateProfile(user!.id, data),
    onSuccess: (updatedProfile) => {
      setUser(updatedProfile); // update Zustand with latest data
    },
    onError: (error) => console.error("Update failed:", error),
  });

  return {
    user,
    login: loginMutation.mutate,
    register: registerMutation.mutate,
    logout: logoutMutation.mutate,
    updateProfile: updateProfileMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    hasLoggedIn: loginMutation.isSuccess,
    isRegistering: registerMutation.isPending,
    hasRegistered: registerMutation.isSuccess,
    isUpdatingProfile: updateProfileMutation.isPending,
    loginError: loginMutation.error,
    registerError: registerMutation.error,
  };
}

// Profile edit screen (where user fills in fullName and dateOfBirth later):
// const { user, updateProfile, isUpdatingProfile } = useAuth();

// updateProfile({
//   fullName: "Jethro Uchechi",
//   dateOfBirth: "2002-05-14",
// });
