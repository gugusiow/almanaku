<!-- 
 this component receives a Book and draws a rectangle in that  
 book's color, which are already CSS color names
-->

<script lang="ts">
    import type { Book } from './types'

    let { book, onselect }: { book: Book; onselect: (book: Book) => void } = $props() // inputs to a component are referred to as props, which is short for properties.
</script>

<button type="button" class="spine" style:background={book.spine} onclick={() => onselect(book)}>
    <span>{book.title}</span>
</button>

<style>
    .spine {
        width: 48px;
        height: 150px;
        border: 4px solid #191919;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        font: inherit;
        cursor: pointer;
    }

    span {
        writing-mode: vertical-rl; /* shows the text vertically from right to left */
        font-size: 12px;
        color: black;
        letter-spacing: 0.05em; /* add gap with size of 5% element's computed font size */
    }
</style>

