<script lang="ts">
  import type { Book } from './lib/types'

  let books = $state<Book[]>([])
  let error = $state<string | null>(null)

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
    <ul>
      {#each books as book (book.id)}
        <li>{book.title}</li>
      {/each}
    </ul>
  {/if}
</main>