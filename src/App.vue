<script setup>
import Navbar from "@/components/app/Navbar.vue";
import Footer from "@/components/app/Footer.vue";
</script>

<template>
  <div class="bg-bg text-ink">
    <Navbar />
    <router-view />
    <Footer />
  </div>
</template>
