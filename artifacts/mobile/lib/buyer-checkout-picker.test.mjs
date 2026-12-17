import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  buyerDeliveryCalendarDays,
  buyerDeliveryDateKey,
  isFutureBuyerDeliveryDate,
  parseBuyerDeliveryDate,
} from './buyer-cart-flow.ts';

const checkoutScreen = readFileSync(new URL('../components/BuyerCheckoutFlow.tsx', import.meta.url), 'utf8');
const datePicker = readFileSync(new URL('../components/BuyerDeliveryDatePicker.tsx', import.meta.url), 'utf8');
const investorUi = readFileSync(new URL('../components/InvestorUI.tsx', import.meta.url), 'utf8');

test('delivery calendar creates the right month grid, including leap days', () => {
  const february = buyerDeliveryCalendarDays(2028, 1);
  assert.deepEqual(february.slice(0, 2), [null, null]);
  assert.equal(february[2], 1);
  assert.equal(february.at(-1), 29);
  assert.equal(february.filter(day => day !== null).length, 29);
  assert.equal(buyerDeliveryDateKey(2028, 1, 29), '2028-02-29');
  assert.equal(parseBuyerDeliveryDate('2028-02-29')?.getDate(), 29);
  assert.equal(parseBuyerDeliveryDate('2028-02-30'), null);
});

test('delivery calendar only allows dates after today', () => {
  const now = new Date(2028, 4, 17, 12);
  assert.equal(isFutureBuyerDeliveryDate('2028-05-17', now), false);
  assert.equal(isFutureBuyerDeliveryDate('2028-05-18', now), true);
  assert.match(datePicker, /disabled=\{!future\}/);
  assert.match(datePicker, /disabled=\{!isFutureBuyerDeliveryDate\(draft\)\}/);
});

test('checkout uses branded searchable pickers for ports and delivery terms', () => {
  assert.match(checkoutScreen, /label="Destination country"/);
  assert.match(checkoutScreen, /label="Destination port"/);
  assert.match(checkoutScreen, /keywords: first\(port, \['unlocode'\]\)/);
  assert.match(checkoutScreen, /label="Delivery term"/);
  assert.match(checkoutScreen, /buyerCartPaymentTerms\(cartItems\)/);
  assert.match(checkoutScreen, /buyerCartSharedPaymentTerms\(productPaymentTerms\)/);
  assert.match(checkoutScreen, /testID="buyer-checkout-payment-term"/);
  assert.match(checkoutScreen, /buildBuyerCheckoutNotes\(notes, paymentTerm\)/);
  assert.doesNotMatch(checkoutScreen, /BUYER_RFQ_PAYMENT_TERMS/);
  assert.match(checkoutScreen, /<BuyerDeliveryDatePicker/);
  assert.doesNotMatch(checkoutScreen, /label="Search port"/);
});

test('delivery term appears as one field label, without a duplicate heading', () => {
  const start = checkoutScreen.indexOf('label="Delivery term"');
  const end = checkoutScreen.indexOf('<BuyerDeliveryDatePicker', start);
  const deliverySection = checkoutScreen.slice(start, end);

  assert.equal((deliverySection.match(/label="Delivery term"/g) ?? []).length, 1);
  assert.doesNotMatch(deliverySection, /<Text[^>]*>Delivery term<\/Text>/);
});

test('checkout uses one shared Payment term field for all products', () => {
  assert.doesNotMatch(checkoutScreen, /Payment terms by product/);
  assert.equal((checkoutScreen.match(/testID="buyer-checkout-payment-term"/g) ?? []).length, 1);
  assert.doesNotMatch(checkoutScreen, /product\.productName/);
  assert.match(checkoutScreen, /SummaryRow label="Payment term" value=\{paymentTerm\}/);
  assert.match(checkoutScreen, /paymentTermsByItem: Object\.fromEntries\(productPaymentTerms\.map\(product => \[product\.key, paymentTerm\]\)\)/);
  assert.doesNotMatch(checkoutScreen, /buyer-checkout-payment-term-\$\{product\.key\}/);
});

test('checkout does not show or fetch company bank accounts before the Proforma Invoice', () => {
  assert.doesNotMatch(checkoutScreen, /useGetBuyerBankAccounts|bankAccountsQuery|selectedBankId|OG Exports receiving account|buyer-checkout-bank-account|OG Exports bank|IBAN \/ account|Pay to:/);
  assert.match(checkoutScreen, /OG Exports will send the Proforma Invoice and payment instructions after the final quotation/);
  assert.match(checkoutScreen, /buildBuyerOrderNotes\(buildBuyerCheckoutNotes\(notes, paymentTerm\), paymentDetails\)/);
  assert.doesNotMatch(checkoutScreen, /Proforma Invoice within 24 hours|Payment details are confirmed with OG Exports/);
  assert.doesNotMatch(checkoutScreen, /setError\('Select an active OG Exports bank account\.'\)/);
});

test('FOB cart skips payment questions and proceeds from delivery to order review', () => {
  assert.match(checkoutScreen, /enabled: !cartMode && ready && Boolean\(apiOrigin\)/);
  assert.match(checkoutScreen, /title=\{isFob \? \(cartMode \? 'Review order' : 'Continue to payment'\)/);
  assert.match(checkoutScreen, /\{step === 2 && isFob && !cartMode \?/);
  assert.match(checkoutScreen, /\{step === \(cartMode \? 2 : 3\) && isFob \?/);
  assert.match(checkoutScreen, /\.\.\.\(!cartMode \? \{ payment_method: paymentMethodCode \} : \{\}\)/);
  assert.match(checkoutScreen, /\(cartMode \? \[\] : methodFields\)/);
  assert.match(checkoutScreen, /setStep\(cartMode \? 1 : 2\)/);
  assert.match(checkoutScreen, /cartMode\s*\?\s*\[\{ number: 1, label: 'Delivery' \}, \{ number: 2, label: 'Review' \}\]/);
});

test('cart and quote-review summaries fit narrow screens and show an honest estimate', () => {
  assert.match(checkoutScreen, /safeAreaTop\s+extraTopPadding=\{12\}/);
  assert.match(investorUi, /\) \+ extraTopPadding/);
  assert.match(checkoutScreen, /flex: 1, minWidth: 0, alignItems: 'center'/);
  assert.match(checkoutScreen, /numberOfLines=\{1\} ellipsizeMode="tail"/);
  assert.match(checkoutScreen, /label="Estimated total"[\s\S]*?hasUnpricedItems \|\| subtotal <= 0 \? 'Price by quotation' : formatFobPrice\(subtotal, cartCurrency\)/);
  assert.match(checkoutScreen, /<SummaryRow label="Freight \/ insurance" value="Quoted separately" \/>/);
  assert.match(checkoutScreen, /flex: 1, minWidth: 0, flexShrink: 1, fontSize: 11/);
});
