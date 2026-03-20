import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, Timestamp } from 'firebase/firestore';

// TODO: Replace with your actual Firebase config from Firebase Console
const firebaseConfig = {
  apiKey: 'AIzaSyDemoApiKeyHere',
  authDomain: 'kutana-salon-demo.firebaseapp.com',
  projectId: 'kutana-salon-demo',
  storageBucket: 'kutana-salon-demo.appspot.com',
  messagingSenderId: '123456789',
  appId: '1:123456789:web:demo'
};

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private db = getFirestore(initializeApp(firebaseConfig));

  constructor() {}

  async submitBooking(data: {
    name: string;
    phone: string;
    service: string;
    message?: string;
  }) {
    try {
      const bookingRef = collection(this.db, 'bookings');
      const booking = await addDoc(bookingRef, {
        ...data,
        createdAt: Timestamp.now(),
        status: 'pending'
      });
      return { success: true, id: booking.id };
    } catch (error) {
      console.error('Error submitting booking:', error);
      throw error;
    }
  }
}
