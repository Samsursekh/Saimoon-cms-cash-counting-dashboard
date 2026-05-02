/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { doc, getDoc, setDoc, collection, writeBatch } from "firebase/firestore";
import { db } from "./firebase";
import { INITIAL_WALLETS } from "../constants";

export async function seedWallets() {
  try {
    const batch = writeBatch(db);
    let hasChanges = false;

    for (const wallet of INITIAL_WALLETS) {
      const walletRef = doc(db, 'wallets', wallet.walletId);
      const snapshot = await getDoc(walletRef);
      
      if (!snapshot.exists()) {
        batch.set(walletRef, wallet);
        hasChanges = true;
      }
    }

    if (hasChanges) {
      await batch.commit();
      console.log('Wallets seeded successfully');
    }
  } catch (error) {
    console.error('Error seeding wallets:', error);
  }
}
