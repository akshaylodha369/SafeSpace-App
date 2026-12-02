import React from 'react';
import { Redirect } from 'expo-router';

export default function Index() {
  // Open the working app directly in the web preview.
  // Avoid waiting on browser storage before the first screen renders.
  return <Redirect href="/(tabs)/home" />;
}
