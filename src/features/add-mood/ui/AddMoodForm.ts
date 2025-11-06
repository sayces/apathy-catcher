import { type Mood, MOOD_EMOJIS } from '@/entities/mood/types';
import { addMood } from '../model';

export class AddMoodForm {
  private selected: Mood | null = null;
  private noteEl = document.getElementById('note') as HTMLTextAreaElement;
  private saveBtn = document.getElementById('save-btn') as HTMLButtonElement;
  private container = document.getElementById('mood-buttons')!;

  constructor(private onSave: () => void) {
    this.renderButtons();
    this.saveBtn.addEventListener('click', () => this.handleSave());
  }

  private renderButtons() {
    const moods: Mood[] = ['happy', 'neutral', 'tired', 'sad', 'angry'];
    this.container.innerHTML = moods
      .map(m => `<button class="mood-btn" data-mood="${m}">${MOOD_EMOJIS[m]}</button>`)
      .join('');

    this.container.querySelectorAll('.mood-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.container.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        this.selected = (btn as HTMLElement).dataset.mood as Mood;
      });
    });
  }

  private handleSave() {
    if (!this.selected) return alert('Выбери настроение!');

    addMood(this.selected, this.noteEl.value);
    this.reset();
    this.onSave();
  }

  private reset() {
    this.noteEl.value = '';
    this.selected = null;
    this.container.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
  }
}