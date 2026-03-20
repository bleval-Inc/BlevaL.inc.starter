// This file contains environment-specific variables
// Create a copy as environment.ts and add your Firebase credentials

export const environment = {
  production: false,
  firebase: {
    apiKey: 'YOUR_API_KEY_HERE',
    authDomain: 'your-project.firebaseapp.com',
    projectId: 'your-project-id',
    storageBucket: 'your-project.appspot.com',
    messagingSenderId: 'your-messaging-sender-id',
    appId: 'your-app-id'
  }
};
