import { Users } from './user';
import mongoose, { Schema, Document } from "mongoose";



export interface Massages extends Document {
    content: string,
    createdAt: Date
}
const MessageSchema: Schema<Massages> = new Schema({
    content: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }
})

export interface Users extends Document {
    usersname: string,
    email: string,
    password: string,
    verifyCode: string,
    verifyCodeExpiry: Date,
    acceptingMessage: boolean,
    isVerified: boolean,
    messages: Massages[]
}

const UserSchema: Schema<Users> = new Schema({
    usersname: {
        type: String,
        required: [true, "Users name is required"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "please use a valid email"]
    },
    password: {
        type: String,
        required: [true, "Email is required"],

    },
    verifyCode: {
        type: String,
        required: true
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    verifyCodeExpiry: {
        type: Date,
        required: true,
        default: Date.now
    },
    acceptingMessage: {
        type: Boolean,
        required: true,
        default : true

    },
    messages: {
        type: [MessageSchema],
        required: true,

    },
})
const UsersModel = (mongoose.models.Users as mongoose.Model<Users>) || mongoose.model<Users>("Users" , UserSchema)

export default UsersModel