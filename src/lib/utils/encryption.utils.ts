"use server only";

import { jwtVerify, SignJWT } from "jose";
import bcrypt from "bcryptjs";

export default class EncryptionUtils {
  private static secretKey = "secretKey";
  private static key = new TextEncoder().encode(this.secretKey);

  public static encryptPassword = async (password: string) => {
    const encryptedPassword = await bcrypt.hash(password, 8);
    return encryptedPassword;
  };

  public static comparePassword = async (password: string, encryptedPassword: string) => {
    return bcrypt.compare(password, encryptedPassword);
  };

  public static isPasswordMatch = async (password: string, userPassword: string) => {
    return bcrypt.compare(password, userPassword);
  };

  public static generateRandomPassword = (length: number = 10): string => {
    const charset = "abcdefghijklmnopqrstuvwxyz0123456789";
    let password = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      password += charset[randomIndex];
    }
    return password;
  };

  public static async encrypt(payload: any) {
    return await new SignJWT(payload)
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("10 sec from now")
      .sign(this.key);
  }

  public static async decrypt(input: string): Promise<any> {
    const { payload } = await jwtVerify(input, this.key, {
      algorithms: ["HS256"],
    });
    return payload;
  }
}
