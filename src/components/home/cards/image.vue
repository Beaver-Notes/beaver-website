<template>
  <div class="relative w-full max-w-3xl mx-auto no-scrollbar">
    <div
      contenteditable="true"
      class="prose prose-sm max-w-none outline-none text-neutral-800 dark:text-white font-sans text-left overflow-hidden p-4"
    >
      <h1 class="text-lg font-semibold mb-2">Butterfly Life Cycle</h1>
      <p class="mb-2">
        This note outlines the four major stages in a butterfly’s life. It
        begins with the egg, followed by the
        <mark
          class="bg-yellow-200/60 dark:bg-yellow-300/30 dark:text-[color:var(--selected-dark-text)]"
          >larva (caterpillar.)</mark
        >
      </p>
      <!-- Mirrors ImageNodeView: bn-image-node + bn-image-frame + resize handles -->
      <div class="bn-image-node is-selected" data-layout="block">
        <div class="bn-image-frame has-explicit-width">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/3/37/Papilionidae_-_Papilio_machaon-2.JPG"
            alt="Butterfly Life Cycle"
          />
          <button
            type="button"
            class="bn-image-resize-handle bn-image-resize-handle--left"
            aria-label="Resize image from the left"
          />
          <button
            type="button"
            class="bn-image-resize-handle bn-image-resize-handle--right"
            aria-label="Resize image from the right"
          />
        </div>
      </div>
      <p class="mt-2">
        It then grows rapidly before entering the
        <mark
          class="bg-green-200/50 dark:bg-green-300/30 dark:text-[color:var(--selected-dark-text)]"
          >pupa (chrysalis)</mark
        >
        stage.
      </p>
    </div>
  </div>
  <div
    class="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-white dark:to-neutral-900 pointer-events-none"
  ></div>
</template>

<script setup></script>

<style scoped>
.bn-image-node {
  display: block;
  clear: both;
  max-width: 100%;
  margin-top: 1em;
  margin-bottom: 1em;
  text-align: center;
}
.bn-image-frame {
  position: relative;
  display: inline-block;
  max-width: 100%;
  box-sizing: border-box;
  vertical-align: top;
}
.bn-image-frame img {
  display: block;
  max-width: 100%;
  height: auto;
  border-radius: 0.5rem;
}
.bn-image-frame.has-explicit-width img {
  width: 100%;
}
.bn-image-node.is-selected .bn-image-frame img {
  outline: 1px solid rgb(var(--color-primary, 251 191 36) / 0.2);
}
.bn-image-resize-handle {
  position: absolute;
  top: 50%;
  width: 0.5rem;
  height: 4.2rem;
  border: 0;
  border-radius: 999px;
  background: rgb(251 191 36 / 0.45);
  box-shadow:
    0 6px 18px rgba(148, 163, 184, 0.26),
    inset 0 0 0 1px rgba(255, 255, 255, 0.35);
  cursor: ew-resize;
  opacity: 0;
  pointer-events: none;
  transform: translateY(-50%) scale(0.92);
  transition: opacity 180ms ease, transform 180ms ease;
  z-index: 2;
  touch-action: none;
}
.bn-image-node.is-selected .bn-image-resize-handle {
  opacity: 1;
  pointer-events: auto;
}
.bn-image-resize-handle--left {
  left: 0.5rem;
}
.bn-image-resize-handle--right {
  right: 0.5rem;
}
</style>
