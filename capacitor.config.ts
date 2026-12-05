import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mauryatradelink.apnacart',
  appName: 'Apna Cart',
  webDir: 'dist',
  server: {
    url: 'https://apna-cart-frontend.onrender.com',
    cleartext: false,
    androidScheme: 'https',
  },
  android: {
    allowMixedContent: false,
  },
};

export default config;
