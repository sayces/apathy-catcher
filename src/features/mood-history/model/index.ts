import { storage } from '@/shared/lib/storage';

export const getHistory = () => storage.getAll();