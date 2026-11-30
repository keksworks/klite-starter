<script lang="ts">
  import Form from './Form.svelte'
  import FormField from './FormField.svelte'

  let name = ''
  let email = ''
</script>

<Form submit={() => {}}>
  <FormField label="Name" bind:value={name}/>
  <FormField label="Email" type="email" bind:value={email} autofocus/>
</Form>
