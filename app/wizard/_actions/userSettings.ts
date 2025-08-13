"use server";

import { UpdateUserCurrencySchema } from "@/schema/userSettings";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export async function UpdateUserCurrency(currency: string) {
  const parsedBoder = UpdateUserCurrencySchema.safeParse({ currency, })

  if (!parsedBoder.success) {
    throw parsedBoder.error;
  }
  const user = await currentUser();
  if (!user) {
    redirect('/sign-in');
  }
  const userSettings = await prisma.userSettings.update({
    where: {
      userId: user.id,
    },
    data: {
      currency,
    },
  })
  return userSettings;

}