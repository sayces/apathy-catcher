import { AddMoodForm } from '@/features/add-mood/ui/AddMoodForm';
import { HistoryList } from '@/features/mood-history/ui/HistoryList';

export class HomePage {
  private history = new HistoryList();

  constructor() {
    new AddMoodForm(() => {
      this.history.render();
    });
    this.history.render();
  }
}