
export const checkoutData = {

  // 1. Valid customer details
  customer: {
    firstName: 'Abhi',
    lastName: 'Kumar',
    email: 'abhimanyu.kumar@emmvee.in',
  },

  // 2. Invalid customer details
  invalidCustomer: {
    invalidEmail: 'abc',
    invalidEmailWithoutDomain: 'abhimanyu@',
    invalidEmailWithoutUsername: '@example.com',
    invalidEmailWithoutExtension: 'abhimanyu@example',
  },

  // 3. Shipping address
  shippingAddress: {
    country: 'India',
    street: '123 MG Road',
    city: 'Bangalore',
    state: 'Karnataka',
    zipCode: '560001',
  },

  // 4. Different billing address
  billingAddress: {
    country: 'India',
    street: '45 Park Street',
    city: 'Kolkata',
    state: 'West Bengal',
    zipCode: '700016',
  },

  // 5. Empty customer details
  emptyCustomer: {
    firstName: '',
    lastName: '',
    email: '',
  },

  // 6. Empty shipping address
  emptyShippingAddress: {
    country: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
  },

  // 7. Empty billing address
  emptyBillingAddress: {
    country: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
  },

  // 8. Invalid address inputs
  invalidAddress: {
    zipCode: 'ABCDE',
    street: '!@#$%',
  },

  // 9. Stripe payment test data
  // Use only after confirming Stripe test mode.
  payment: {
    testCardNumber: '4242424242424242',
    expiryMonth: '12',
    expiryYear: '34',
    cvc: '123',
  },

};
