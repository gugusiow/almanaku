<script lang="ts">
  import type { Book } from './lib/types'
  import Spine from './lib/Spine.svelte' 
  import BookPanel from './lib/BookPanel.svelte'

  let books = $state<Book[]>([])
  let error = $state<string | null>(null)
  let selected = $state<Book | null>(null)  // null means panel is closed, otherwise book is open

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
  }
</style>

<!-- start frontend
  npm run dev
-->

<!-- start backend
  npx json-server --watch data/books.json --port 3001 
-->