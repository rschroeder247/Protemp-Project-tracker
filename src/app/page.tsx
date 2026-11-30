import { TrackerClient } from '@/components/TrackerClient';
import { fetchAllTasks, fetchAllProgress } from '@/lib/supabase';

export const revalidate = 0; // Fresh on every request

export default async function Page() {
  let initialDbTasks: any[] = [];
  let initialDbProgress: any[] = [];

  try {
    const [tasks, progress] = await Promise.all([
      fetchAllTasks(),
      fetchAllProgress(),
    ]);

    if (tasks) initialDbTasks = tasks;
    if (progress) initialDbProgress = progress || [];
  } catch (err) {
    console.error('SSR fetch error:', err);
  }

  return (
    <TrackerClient
      initialDbTasks={initialDbTasks}
      initialDbProgress={initialDbProgress}
    />
  );
}
