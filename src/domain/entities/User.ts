export class User {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string,
    public readonly password: string,
    public readonly role: string, // 'admin' or 'user'
    public readonly created_at?: Date
  ) {}
}
