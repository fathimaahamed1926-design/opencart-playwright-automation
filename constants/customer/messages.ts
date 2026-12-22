export const CheckoutMessages = {
    ORDER_PLACED: "Your order has been placed!"
} as const;

export const PaymentMessages = {
    NO_PAYMENT_OPTIONS: "Warning: No Payment options are available."
} as const;

export const MyAccountMessages = {
  ACCOUNT_CREATED: "Your Account Has Been Created!"
} as const;

export const WishListMessages = {
    WISHLIST_MODIFIED: "Success: You have modified your wish list!"
} as const;

export const AddressMessages= {
    ADDRESS_ADDED: "Your address has been successfully added",
    ADDRESS_UPDATED: "Your address has been successfully updated",
    ADDRESS_DELETED: "Your address has been successfully deleted",
    DEFAULT_ADDRESS_DELETE_WARNING: "Warning: You can not delete your default address!"
} as const;

export const RegistrationMessages = {
    NEW_USER_REGISTERED: "Your Account Has Been Created!",
    DUPLICATE_USER_REJECTED: "Warning: E-Mail Address is already registered!",
    PASSWORD_MISMATCH: "Password confirmation does not match password!",
    INVALID_EMAIL: "E-Mail Address does not appear to be valid!",
    VALID_PASSWORD_RANGE: "Password must be between 4 and 20 characters!",
    VALID_TELEPHONE_RANGE: "Telephone must be between 3 and 32 characters!",
    VALID_FIRST_NAME: "First Name must be between 1 and 32 characters!",
    VALID_LAST_NAME: "Last Name must be between 1 and 32 characters!",
    AGREE_PRIVACY_POLICY: "Warning: You must agree to the Privacy Policy!"

} as const;

export const LoginMessages = {
    LOGIN_FAILURE: "Warning: No match for E-Mail Address and/or Password."
}
