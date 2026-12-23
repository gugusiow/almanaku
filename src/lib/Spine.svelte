<!-- 
 this component receives a Book and draws a rectangle in that  
 book's color, which are already CSS color names
-->

<script lang="ts">
    import type { Book } from './types'

    let { book, onselect }: { book: Book; onselect: (book: Book) => void } = $props() // inputs to a component are referred to as props, which is short for properties.
</script>

<button type="button" class="spine" title={book.title} onclick={() => onselect(book)}>
    <img src="/spines/{book.spine}.png" alt="{book.title}"/>
    <!-- <span>{book.title}</span> -->
</button>

<style>
    .spine {
        position: relative;
        padding: 0;
        border: none;
        background: none;
        width: 64px;
        height: 192px;
        cursor: pointer;
        transition: transform 0.12s ease-out;
    }
    
    /* hover animation */
    .spine:hover {  
        transform: translateY(-4px);
    }

    img {
        width: 100%;
        height: 100%;
        image-rendering: pixelated;
    }

    span {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        /* writing-mode: vertical-rl; shows the text vertically from right to left */
        /* font-size: 12px; */
        /* color: black; */
        /* letter-spacing: 0.05em; add gap with size of 5% element's computed font size */
    }
</style>

