import axios from 'axios';
// import Config from 'react-native-config';

const api = axios.create({
  baseURL: 'https://api.gillerp.com/', // replace with your real base URL
  headers: {
    'Content-Type': 'application/json',
    'auth_token':'fU5DZc1HCdlBzfJZ5k9ECR7tU8a11685OWZ0J9T1QqWgqWvdbR538aOjGfP4SMpG'
  },
});

export default api;
