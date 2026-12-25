import type { ActorRef } from '@/types/firestore';
import { auth } from './config';

export const getCurrentActor = (): ActorRef => {
  const user = auth.currentUser;
  if (!user) throw new Error('You must be signed in to perform this action.');
  return { uid: user.uid, email: user.email };
};
