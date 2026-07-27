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
import { useCallback } from "react";

export function useAuth() {
  const { user, setUser, isCheckingAuth, setIsCheckingAuth } = useUserStore();
  const queryClient = useQueryClient();

  const checkAuth = useCallback(async () => {
    try {
      const authUser = await account.get();
      const profile = await fetchProfile(authUser.$id);
      setUser(profile);
    } catch {
      setUser(null);
    } finally {
      setIsCheckingAuth(false);
    }
  }, [setUser, setIsCheckingAuth]);

  const loginMutation = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      loginUser(email, password),
    onSuccess: async (authUser) => {
      const profile = await fetchProfile(authUser.$id);
      setUser(profile);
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
      const newUser = await account.create({
        userId: ID.unique(),
        email,
        password,
        name: username,
      });
      await createProfile(newUser.$id, email, username);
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
      queryClient.clear();
    },
  });

  const updateProfileMutation = useMutation({
    mutationFn: (
      data: Partial<
        Pick<UserProfile, "username" | "avatar" | "fullName" | "dateOfBirth">
      >,
    ) => updateProfile(user!.id, data),
    onSuccess: (updatedProfile) => {
      setUser(updatedProfile);
    },
    onError: (error) => console.error("Update failed:", error),
  });

  return {
    user,
    isCheckingAuth,
    checkAuth,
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
