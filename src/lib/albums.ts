import { supabase } from "./supabase";

export type List = {
  id: string
  title: string
  user_id: string
  is_public: boolean 
  created_at: string
}

export type ListItem = {
  id: string
  list_id: string
  text: string
  position: number
  created_at: string
}

export type ListWithItems = List & {
    items: ListItem[]
}

// Load every public album and its items.
export async function getPublicAlbums(): Promise<ListWithItems[]> {
  const { data: lists, error: listsError } = await supabase
    .from('lists')
    .select('*')
    .eq('is_public', true)
    .order('created_at', { ascending: false })

  if (listsError) throw listsError

  const { data: items, error: itemsError } = await supabase
    .from('list_items')
    .select('*')   
    .order('position', { ascending: true })

  if (itemsError) throw itemsError

  return (lists ?? []).map((list) => ({
    ...list,
    items: (items ?? []).filter(
      (item) => item.list_id === list.id
    ),
  }))
}

export async function getUserAlbums(): Promise<ListWithItems[]> {
  const { data: { user }, error: userError } =
    await supabase.auth.getUser()

  if (userError) throw userError

  if (!user) {
    throw new Error('You must be logged in to view your albums.')
  }

  const { data: lists, error: listsError } = await supabase
    .from('lists')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (listsError) throw listsError

  const { data: items, error: itemsError } = await supabase
    .from('list_items')
    .select('*')
    .order('position', { ascending: true })

  if (itemsError) throw itemsError

  return (lists ?? []).map((list) => ({
    ...list,
    items: (items ?? []).filter(
      (item) => item.list_id === list.id
    ),
  }))
}

//Creating a new list and saving to database
export async function createAlbum(
    title: string,
    itemTexts: string[],
    isPublic: boolean
): Promise<ListWithItems> {
    const trimTitle = title.trim()
    const trimItems = itemTexts
    .map((item) => item.trim())
    .filter(Boolean)

    //If title entry is empty, throw error
    if (!trimTitle) {
        throw new Error('Album must have a name.')
    }

    // Get the currently logged-in user
    const { data: { user }, error: userError } =
      await supabase.auth.getUser()

    if (userError) throw userError

    if (!user) {
      throw new Error('You must be logged in to create an album.')
    }

    //Insert album title, owner, and public status into database
    const { data: list, error: listError } = await supabase
    .from('lists')
    .insert({ 
      title: trimTitle,
      user_id: user.id,
      is_public: isPublic, 
    })
    .select()
    .single()

    if (listError) throw listError

    //Insert album items into database
    if (trimItems.length > 2) {
        const rows = trimItems.map((text, index) => ({
            list_id: list.id,
            text,
            position: index,
        }))

        const { error: itemsError } = await supabase
          .from('list_items')
          .insert(rows)

        if (itemsError) {
            throw new Error(
                `Album was created, but items were not saved, please add atleast 3 songs to create album: ${itemsError.message}`
            )
        }
    }
    
    return {
        ...list,
        items: trimItems.map((text, index) => ({
            id: `new-${index}`,
            list_id: list.id,
            text,
            position: index,
            created_at: list.created_at,
        }))
    }
}
