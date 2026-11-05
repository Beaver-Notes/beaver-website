<template>
  <div class="container pb-6 mx-auto px-4">
    <h3 class="text-xl text-amber-500 font-bold text-center">Testimonials</h3>
    <h1 class="text-4xl dark:text-white font-bold text-center mb-12" style="letter-spacing: -0.02em">
      Loved by people who value their privacy
    </h1>
    <div class="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      <!-- It's Foss -->
      <a
        class="border-b md:border-b-0 md:border-r dark:border-neutral-700 p-6 flex items-center text-neutral-600 dark:text-neutral-300"
        href="https://news.itsfoss.com/beaver-notes/"
      >
        <div>
          <p class="mb-2">
            “In my brief usage, Beaver Notes seems like a solid note-taking
            option... I suggest you try it, as it offers plenty of valuable
            features.”
          </p>
          <div class="flex items-center">
            <img
              class="w-auto h-10 rounded-full mr-4"
              src="../../assets/home/itsfoss.png"
              alt="It's foss logo"
            />
            <p class="font-bold">IT'S FOSS</p>
          </div>
        </div>
      </a>
      <!-- Tromjaro -->
      <a
        class="border-b md:border-b-0 md:border-r dark:border-neutral-700 p-6 flex items-center text-neutral-600 dark:text-neutral-300"
        href="https://forum.tromjaro.com/t/tromjaro-2024-01-07-and-a-longish-article/207"
      >
        <div>
          <p class="mb-2">
            "After tens and tens of notes taking apps that I’ve tested over the
            years, I think I found the perfect one. One that allows you to take
            notes in a simple manner, private, but modern looking and with
            markdown support."
          </p>
          <div class="flex items-center">
            <img
              class="w-10 h-10 rounded-full mr-4"
              src="https://forum.tromjaro.com/user_avatar/forum.tromjaro.com/tio/240/359_2.png"
              alt="TROMJARO's developer avatar"
            />
            <p class="font-bold">TROMJARO's developer</p>
          </div>
        </div>
      </a>
      <!-- GNULinux.ch -->
      <a
        class="p-6 flex items-center text-neutral-600 dark:text-neutral-300"
        href="https://gnulinux.ch/serie-strukturierte-notizen-beaver-notes"
      >
        <div>
          <p class="mb-2">
            "The only thing missing from my happiness is the perfect note-taking
            tool... For me, it usually boils down to two things: too simple/too
            confusing or too cluttered/too complex. The Beaver Notes program
            falls somewhere in between"
          </p>
          <p class="mb-2">
            Translated from German using
            <strong class="text-amber-500">Deepl</strong>
          </p>
          <div class="flex items-center">
            <img
              class="w-10 h-10 rounded-full mr-4"
              src="https://gnulinux.ch/bl-content/uploads/GNULinux.ch.svg"
              alt="GNU/Linux.ch"
            />
            <p class="font-bold">GNU/Linux.ch</p>
          </div>
        </div>
      </a>
    </div>
    <div class="mt-12 text-center flex gap-6 justify-center">
      <!-- OpenAlternative Light -->
      <a
        href="https://openalternative.co/beaver-notes?utm_source=openalternative&utm_medium=badge&utm_campaign=embed&utm_content=tool-beaver-notes"
        target="_blank"
        class="dark:hidden"
        ><img
          src="https://openalternative.co/beaver-notes/badge.svg?theme=light&width=250&height=54"
          width="250"
          height="54"
          alt="Beaver Notes badge"
          loading="lazy"
          class="mx-auto"
      /></a>

      <!-- OpenAlternative Dark -->
      <a
        href="https://openalternative.co/beaver-notes?utm_source=openalternative&utm_medium=badge&utm_campaign=embed&utm_content=tool-beaver-notes"
        target="_blank"
        class="hidden dark:block"
        ><img
          src="https://openalternative.co/beaver-notes/badge.svg?theme=dark&width=250&height=54"
          width="250"
          height="54"
          alt="Beaver Notes badge"
          loading="lazy"
          class="mx-auto"
      /></a>

      <!-- Product Hunt Light -->
      <a
        href="https://www.producthunt.com/products/beaver-notes?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-beaver-notes"
        target="_blank"
        class="dark:hidden"
      >
        <img
          src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1046776&theme=light"
          width="250"
          height="54"
          alt="Beaver Notes on Product Hunt"
          loading="lazy"
          class="mx-auto"
        />
      </a>

      <!-- Product Hunt Dark -->
      <a
        href="https://www.producthunt.com/products/beaver-notes?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-beaver-notes"
        target="_blank"
        class="hidden dark:block"
      >
        <img
          src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1046776&theme=dark"
          width="250"
          height="54"
          alt="Beaver Notes on Product Hunt"
          loading="lazy"
          class="mx-auto"
        />
      </a>
    </div>
  </div>
</template>
