import { AxiosRequestConfig } from 'axios';

export function pmuRequestConfig(): AxiosRequestConfig {
  const apiKey = process.env.PMU_SYNC_API_KEY;
  return apiKey ? { headers: { 'api-key': apiKey } } : {};
}
