interface PaymentStrategy {
  pay(amount: number): void;
}

class CreditCardPayment implements PaymentStrategy {
  pay(amount: number) { console.log(`Paid ${amount} with Credit Card`); }
}

class PayPalPayment implements PaymentStrategy {
  pay(amount: number) { console.log(`Paid ${amount} with PayPal`); }
}

class PaymentContext {
  constructor(private strategy: PaymentStrategy) {}
  execute(amount: number) { this.strategy.pay(amount); }
}

new PaymentContext(new CreditCardPayment()).execute(500);
new PaymentContext(new PayPalPayment()).execute(300);
