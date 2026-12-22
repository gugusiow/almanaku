<script lang="ts">
    import type { Book } from './types'

    let { book, onclose }: { book: Book; onclose: () => void } = $props()
</script>

<section class="panel">
    <button type="button" onclick={onclose}>Close</button>
    <h2>{book.title}</h2>
    <p>{book.author}</p>
    {#if book.score !== undefined}
        <p>Score: {book.score}</p>
    {/if}
    {#if book.dateFinished} 
        <p>Finished: {book.dateFinished}</p>
    {/if}
    <p>{book.summary ?? 'No summary.'}</p>
    <p>{book.review ?? 'No review.'}</p>
</section>

<style>
    .panel {
        width: min(420px, 90vw);
        margin: 24px auto 0;
        padding: 16px;
        background: #f4efe6;
        color: #1a1a1a;
        font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
        transform-origin: top center;
        animation: open-book 0.4s ease-out;
    }

    @keyframes open-book {
        from {
            transform: scaleX(0.15);
            opacity: 0.3;
        } 
        to {
            transform: scaleX(1);
            opacity: 1;
        }
    }
</style>