import { Component, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  standalone: true,
  imports:[CommonModule],
  selector: 'app-card-input',
  template: `
    <input
      [value]="value"
      (input)="onInput($event)"
      placeholder="Card Number"
      maxlength="16"
    />
    <small *ngIf="value && !isValid()">Invalid Card</small>
  `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CardInputComponent),
      multi: true
    }
  ]
})
export class CardInputComponent implements ControlValueAccessor {

  value = '';

  onChange = (val: any) => {};
  onTouched = () => {};

  writeValue(value: any): void {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  onInput(event: any) {
    const val = event.target.value.replace(/\D/g, '');
    this.value = val;
    this.onChange(val);
  }

  isValid(): boolean {
    return this.luhnCheck(this.value);
  }


  luhnCheck(card: string): boolean {
    let sum = 0;
    let double = false;

    for (let i = card.length - 1; i >= 0; i--) {
      let digit = parseInt(card[i]);

      if (double) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }

      sum += digit;
      double = !double;
    }

    return sum % 10 === 0;
  }
}