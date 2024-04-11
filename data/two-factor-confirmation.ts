import { db } from "@/lib/db";

/* this function is used to check whether the user has confirmed his two factor authentication */
export const getTwoFactorConfirmationByUserId = async (
  userId: string
) => {
  try {
    const twoFactorConfirmation = await db.twoFactorConfirmation.findUnique({
      where: { userId }
    })

    return twoFactorConfirmation
  } catch (error) {
    return null
  }
}