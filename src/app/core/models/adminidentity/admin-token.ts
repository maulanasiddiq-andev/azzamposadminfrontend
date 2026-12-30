export class AdminToken {
    token: string;
    refreshToken: string;
    refreshTokenExpiryTime: Date = new Date();
    needTelegramToLogin: boolean;
    isValidLogin: boolean;
}