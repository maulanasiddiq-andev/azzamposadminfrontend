import { booleanAttribute, ChangeDetectionStrategy, Component, input, model } from '@angular/core';

@Component({
  selector: 'app-toggle-status',
  templateUrl: './toggle-status.html',
  styleUrl: './toggle-status.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToggleStatusComponent {
  readonly label = input<string>();
  readonly idToggle = input.required<string>();
  readonly desc = input<string>();
  readonly labelCheckbox = input<string>();
  readonly isMandatory = input(false, { transform: booleanAttribute });
  readonly isHasTooltip = input(false, { transform: booleanAttribute });
  readonly toolTipText = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly showDesc = input(true, { transform: booleanAttribute });

  // writable, supports two-way binding: [(isChecked)]="value"
  readonly isChecked = model(false);

  toggleCheckbox() {
    this.isChecked.update(v => !v);
  }
}