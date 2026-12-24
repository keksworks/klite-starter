
// class auth.EmailRequest
export interface EmailRequest {email: Email}
// class auth.EmailCodeRequest
export interface EmailCodeRequest {email: Email; code: string}
// class users.Role
export enum Role {ADMIN = 'ADMIN', USER = 'USER'}
// class users.User
export interface User {firstName: string; lastName: string; email: Email; avatarUrl?: URI; lastLoginAt?: Instant; lang: string; refreshToken?: string; role: Role; updatedAt?: Instant; id: Id<User>; name: string; createdAt: Instant}
// class todos.Todo
export interface Todo {item: string; completedAt?: Instant; id: Id<Todo>; createdAt: Instant}

// klite.Id
export type Id<T> = string & {_of?: T}
// java.time.Instant
export type Instant = `${number}-${number}-${number}T${number}:${number}:${number}Z`
// java.net.URI
export type URI = `${string}://${string}`
// klite.Email
export type Email = `${string}@${string}`
