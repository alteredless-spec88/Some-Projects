import { Component, computed, input, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroXMark } from '@ng-icons/heroicons/outline';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [NgIcon],
  viewProviders: [provideIcons({heroXMark})],
  templateUrl: './modal.component.html',
})
export class ModalComponent {
  isOpen = input(false)
  title = input.required<string>()
  error = input<string | null>(null)
  label = input.required<string>()
  secondaryLabel = input<string>()
  secondaryLabelAction = output<void>()
  hasSecondaryLabel = computed(()=> !!this.secondaryLabel())
  onSubmit = output<void>()
  onClose = output<void>()

  handleClose(): void {
    this.onClose.emit()
  }

  handleSecondaryLabel() : void {
    this.secondaryLabelAction.emit()
  }

  handleClick(): void {
    this.onSubmit.emit()
  }
}
