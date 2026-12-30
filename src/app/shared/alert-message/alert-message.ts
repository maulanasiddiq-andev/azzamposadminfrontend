import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-alert-message',
  templateUrl: './alert-message.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertMessageComponent {
  readonly message = input<string>();
  readonly type = input<'danger' | 'success' | 'warning' | 'info'>('danger');
}