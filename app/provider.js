"use client"

import { db } from '../configs/db';
import { Users } from '../configs/schema';
import { useUser } from '@clerk/nextjs';
import { eq } from 'drizzle-orm';
import React, { useEffect } from 'react';

const Provider = ({ children }) => {
  const { user, isLoaded } = useUser();

  const isNewUser = async () => {
    try {
      const result = await db.select().from(Users)
        .where(eq(Users.email, user?.primaryEmailAddress?.emailAddress));
      if (!result[0]) {
        await db.insert(Users).values({
          name: user.fullName,
          email: user?.primaryEmailAddress?.emailAddress,
          imageUrl: user?.imageUrl,
        });
        console.log("New user inserted");
      }
    } catch (error) {
      console.error("Error checking or inserting user:", error);
    }
  };

  useEffect(() => {
    if (isLoaded && user) {
      isNewUser();
    }
  }, [isLoaded, user]);

  return (
    <div>
      {children}
    </div>
  );
};

export default Provider;
