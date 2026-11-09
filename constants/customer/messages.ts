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
    New_User_Registered: "Your Account Has Been Created!",
    Duplicate_User_Rejected: "Warning: E-Mail Address is already registered!"
} as const;