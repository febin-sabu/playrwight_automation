const { v4: uuidv4 } = require('uuid');

// Function to generate random username
function generateRandomUsername() {
  return `user_${uuidv4().substring(0, 8)}`;
}

// Function to generate random email
function generateRandomEmail() {
  const randomString = uuidv4().substring(0, 8);
  return `testuser_${randomString}@automation.com`;
}

const TEST_DATA = {
  // Valid User Data with Random Generation
  validUser: {
    email: generateRandomEmail(),
    userName: 'febins',
    password: 'Oneplus@890',
    userPassword: 'Oneplus@890',
    userNameID: generateRandomUsername(),
    safePayUsername: 'safeUser123',
    safePayPassword: 'safePass@123',
  },

  // Invalid User Data
  invalidUser: 'notanemail',
  invalidPassword: 'weak',
  emptyString: '',
  invalidEmaiL: 'invalideemail',

  // Login Test Data
  invalidLoginPassword: 'WrongPassword@123',
  nonExistentEmail: 'nonexistent@automation.com',

  // Product Data
  products: {
    speakers: {
      name: 'Speakers',
      category: 'Speakers',
    },
    headphones: {
      name: 'Headphones',
      category: 'Headphones',
    },
  },

  // Payment Data
  cardDetails: {
    cardNumber: '123456789098',
    expiryMonth: '12',
    expiryYear: '2027',
    cvv: '774',
    cardholderName: 'Test User',
  },

  // Error Messages
  errorMessages: {
    invalidEmail: 'Your email address isn\'t formatted correctly',
    passwordMismatch: 'Passwords do not match',
    duplicateEmail: 'Email already exists',
    invalidLogin: 'Incorrect user name or password',
    emptyField: 'This field is required',
  },
};

module.exports = TEST_DATA;