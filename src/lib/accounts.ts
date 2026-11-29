import { supabase } from "./supabase";

export type User = {
    id: string
    username: string
    email: string
}

//Get the current user
export async function getCurrentUser() {
  const { data, error } = await supabase.auth.getUser();

  if (error) throw error;

  return data.user;
}

//Create a new user
export async function createUser(
    username: string,
    email: string,
    password: string
): Promise<User> {
    const trimUser = username.trim()
    const trimEmail = email.trim()

    if (!trimUser || !trimEmail || !password.trim()) {
        throw new Error("Please fill out all fields.")
    }

    const { data, error } = await supabase.auth.signUp({
        email: trimEmail,
        password: password,
        options: {
            data: {
                username: trimUser,
            },
        },
    })

    if (error) throw error

    if(!data.user) {
        throw new Error("Could not create user.")
    }

    return {
        id: data.user.id,
        username: trimUser,
        email: trimEmail
    }
}

export async function loginUser(
    email: string,
    password: string
) {
    const trimEmail = email.trim()

    if (!trimEmail || !password) {
        throw new Error("Please enter your email and password.")
    }

    const { data, error } = await supabase.auth.signInWithPassword({
        email: trimEmail,
        password,
    })

    if (error) throw error

    return data.user
}
