export default class UserDto {
  constructor(user) {
    this.id = user.id || user._id;
    this.login = user.login;
    this.password = user.password;
    this.cart = user.cart || [];
  }

  static fromRequest(body) {
    return new UserDto({
      _id: undefined,
      login: body.login,
      password: body.password,
      cart: body.cart || []
    });
  }

  toObject() {
    const user = {
      login: this.login,
      password: this.password,
      cart: this.cart
    };

    Object.keys(user).forEach((key) => {
      if (user[key] === undefined) {
        delete user[key];
      }
    });

    return user;
  }
}
