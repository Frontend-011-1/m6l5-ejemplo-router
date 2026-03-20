<script setup>
const routes = [
  {
    path: '/',
    label: 'Home'
  },
  {
    path: '/about',
    label: 'About',
  },
  {
    path: '/contact',
    label: 'Contact'
  }
]
</script>

<template>
  <nav>
    <ul>
      <li v-for="route in routes" :key="route.label">
        <RouterLink :to="route.path">{{ route.label }}</RouterLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
ul {
  display: flex;
  justify-content: end;
  gap: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.362);
}

li {
  list-style: none;
}

a {
  text-decoration: none;
}
</style>