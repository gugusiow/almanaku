<script lang="ts">
  import type { Book } from './lib/types'
  import Spine from './lib/Spine.svelte' 
  import BookPanel from './lib/BookPanel.svelte'

  let books = $state<Book[]>([])
  let error = $state<string | null>(null)
  let selected = $state<Book | null>(null)  // null means panel is closed, otherwise book is open

  let title = $state('')
  let author = $state('')
  let spine = $state('yellow')

  $effect(() => {
    fetch('/books')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<Book[]>
      })
      .then((data) => {
        books = data
      })
      .catch((err: unknown) => {
        error = err instanceof Error ? err.message : 'Failed to load books'
      })
  })

  function nextBookId(books: Book[]): string {
    const numbers = books
      .map((book) => Number(book.id.slice(3)))
      .filter((n) => Number.isFinite(n))

    const max = numbers.length === 0 ? 0 : Math.max(...numbers)
    return `bk-${String(max + 1).padStart(3, '0')}` // next book id will have 000 padding
  }

  async function addBook(event: SubmitEvent) {
    event.preventDefault()
    if (!title.trim() || !author.trim()) return

    const book: Book = {
      id: nextBookId(books),
      title: title.trim(),
      author: author.trim(),
      status: 'to-read',
      spine,
    }

    const res = await fetch('/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book),
    }) 
    
    if (!res.ok) {
      error = `HTTP ${res.status}`
      return
    }

    const saved = (await res.json()) as Book 
    books = [...books, saved]
    title = ''
    author = ''
  }
</script>

<main>
  <h1>AlmanaKu</h1>
  
  {#if error} 
    <p>Could not load books: {error}</p>
  {:else if books.length === 0}
    <p>Loading...</p>
  {:else}
    <div class="shelf">
      {#each books as book (book.id)}
        <Spine {book} onselect={(picked) => (selected = picked)} />
      {/each}
    </div>
  {/if}
  {#if selected}
    {#key selected.id}  <!-- this destroys the old panel and creates a new one when id changes -->
    <BookPanel book={selected} onclose={() => (selected = null)} />
    {/key}
  {/if}
   
  <form onsubmit={addBook}>
    <input bind:value={title} placeholder="Title" />
    <input bind:value={author} placeholder="Author" />
    <select bind:value={spine}>
      <option value="yellow">Yellow</option>
      <option value="green">Green</option>
    </select>
    <button type="submit">Add Book</button>
  </form>
</main>

<style> 
  .shelf {
    margin-inline: auto;  /* align the shelf to page center */
    display: flex;
    align-items: flex-end;
    gap: 10px;
    padding: 12px;
    background: #B8926A;
    width: fit-content;
    border: 4px solid #3a2a1c;
    box-shadow: 0 8px 0 #3a2a1c;
  }

  :global(body) { 
    background: rgb(55, 68, 88);
  }

  main {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 48px 16px;
    box-sizing: border-box;
  }

  h1 {
    margin: 0 0 32px;
    color: #f4efe6;
    font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
    font-size: 40px;
    letter-spacing: 0.04em;
  }

  form {
    display: flex;
    gap: 10px;
    margin-top: 20px;
  }

  input, select, form button {
    font: inherit;
    padding: 6px 8px;
  }

</style>

<!-- start frontend
  npm run dev
-->

<!-- start backend
  npx json-server --watch data/books.json --port 3001 
-->