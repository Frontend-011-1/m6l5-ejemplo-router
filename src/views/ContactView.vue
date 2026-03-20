<script setup>
import Navbar from '@/components/Navbar.vue';


</script>

<template>
  <div>
    <h1>Contacto</h1>
    <form>
      <div>
        <label for="email">Email</label>
        <input type="email" name="email" id="email" placeholder="Ej: juanitoperez@gmail.com">
      </div>
      <div>
        <label for="mensaje">Mensaje</label>
        <textarea name="mensaje" id="mensaje"></textarea>
      </div>
      <button>Enviar mensaje</button>
    </form>
    <p><small>Este formulario si funciona.</small></p>
  </div>
</template>

<style scoped></style>