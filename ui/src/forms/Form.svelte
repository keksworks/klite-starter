<script lang="ts">
  import {onMount} from 'svelte'
  import type {FormEventHandler} from 'svelte/elements'

  export let submit: FormEventHandler<HTMLFormElement>

  export let validated = false

  let form: HTMLFormElement

  onMount(() => setTimeout(() => form?.querySelector<HTMLElement>('[autofocus]')?.focus()))
</script>

<form bind:this={form} on:invalid|capture={() => validated = true} class:validated
      on:submit|preventDefault={submit} class={$$props.class ?? 'spaced'} {...$$restProps}>
  <slot/>
</form>

<style lang="postcss">
  @reference 'src/global.css';

  :global(.validated input:invalid), :global(.validated select:invalid), :global(.validated textarea:invalid), :global(.validated .invalid) {
    @apply border-danger-500 ring-danger-500 focus:border-danger-500 focus:ring-danger-500;
  }
</style>
