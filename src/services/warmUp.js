import { BACKEND_URL } from '../config/api';
import { warmUpN8n } from './n8nService';

/**
 * Free hosting tiers (e.g. Render) put idle servers to sleep. Ping the backend
 * and n8n as soon as the app loads so they're awake by the time they're needed.
 */
export function warmUpServices() {
  fetch(`${BACKEND_URL}/api/health`).catch(() => {});
  warmUpN8n();
}
