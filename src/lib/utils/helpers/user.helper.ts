import { User } from "@prisma/client";

export default class UserHelper implements Omit<User, "password" > {
  id;
  email;
  name;
  isEmailVerified;
  imageUrl;
  createdAt;
  updatedAt;
  active;

  constructor(user: Omit<User, "password" > ) {
    this.id = user.id;
    this.email = user.email;
    this.name = user.name;
    this.isEmailVerified = user.isEmailVerified;
    this.imageUrl = user.imageUrl;
    this.createdAt = user.createdAt;
    this.updatedAt = user.updatedAt;
    this.active = user.active;
  }

  static fromArray(users: Omit<User, "password" > []): UserHelper[] {
    return users.map((user) => new UserHelper(user));
  }
}
