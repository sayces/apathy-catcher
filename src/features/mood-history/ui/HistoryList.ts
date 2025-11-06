import { getHistory } from '../model';
import { MOOD_EMOJIS } from '@/entities/mood/types';

export class HistoryList {
  private container = document.getElementById('entries-list')!;

  render() {
    const entries = getHistory().reverse();
    this.container.innerHTML = entries.length
      ? entries.map(e => `
          <div class="entry">
            <span class="emoji">${MOOD_EMOJIS[e.mood]}</span>
            <span class="date">${new Date(e.timestamp).toLocaleString('ru-RU')}</span>
            ${e.note ? `<p class="note">${e.note}</p>` : ''}
          </div>
        `).join('')
      : '<p>Пока нет записей...</p>';
  }
}