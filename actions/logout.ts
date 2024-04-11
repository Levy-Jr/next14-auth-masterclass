"use server"

import { signOut } from "@/auth"

export const logout = async () => {
  // if you want to do some server stuff you can do it here

  await signOut()
}