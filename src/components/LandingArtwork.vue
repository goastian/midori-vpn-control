<script setup lang="ts">
withDefaults(defineProps<{ scene?: string }>(), { scene: 'globe' })
</script>

<template>
  <svg
    v-if="scene === 'globe'"
    class="network-art"
    viewBox="0 0 600 560"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="300" cy="280" r="246" class="orbit orbit-outer" />
    <circle cx="300" cy="280" r="205" class="orbit" />
    <g class="globe-grid" transform="rotate(-18 300 280)">
      <circle cx="300" cy="280" r="170" />
      <ellipse cx="300" cy="280" rx="74" ry="170" />
      <ellipse cx="300" cy="280" rx="132" ry="170" />
      <ellipse cx="300" cy="280" rx="170" ry="65" />
      <ellipse cx="300" cy="280" rx="170" ry="124" />
      <path d="M130 280h340M300 110v340" />
    </g>
    <g class="network-routes">
      <path d="M111 213Q298 18 486 179M111 213Q245 394 438 422M486 179Q352 267 438 422" />
      <path d="M172 408Q93 211 367 98M367 98Q532 285 172 408" />
    </g>
    <g class="network-nodes">
      <circle cx="111" cy="213" r="8" />
      <circle cx="486" cy="179" r="8" />
      <circle cx="438" cy="422" r="8" />
      <circle cx="172" cy="408" r="6" />
      <circle cx="367" cy="98" r="6" />
    </g>
    <circle class="signal-ring" cx="486" cy="179" r="23" />
    <circle class="signal-ring signal-ring-second" cx="111" cy="213" r="23" />
    <path class="network-spark" d="M513 350v24m-12-12h24M98 101v18m-9-9h18" />
  </svg>
  <svg v-else class="scene-art" viewBox="0 0 520 380" fill="none" aria-hidden="true">
    <circle class="scene-disc" cx="274" cy="190" r="142" />
    <ellipse
      class="scene-orbit"
      cx="274"
      cy="190"
      rx="210"
      ry="73"
      transform="rotate(-24 274 190)"
    />
    <g v-if="scene === 'wifi'" class="scene-object">
      <path class="art-fill" d="M126 186a13 13 0 0 1 13-13h222a13 13 0 0 1 13 13v123H126z" />
      <path class="art-surface" d="M140 190h220v104H140z" />
      <path class="art-fill" d="m108 309-20 15a8 8 0 0 0 5 14h316a8 8 0 0 0 5-14l-22-15z" />
      <path
        class="art-stroke"
        d="M192 129a82 82 0 0 1 116 0m-95 22a52 52 0 0 1 74 0m-52 22a21 21 0 0 1 30 0"
      />
      <circle class="art-accent" cx="250" cy="199" r="5" />
      <rect class="art-accent" x="223" y="222" width="55" height="47" rx="10" />
      <path class="art-stroke" d="M237 222v-10a14 14 0 0 1 28 0v10" />
      <path class="art-light-stroke" d="M251 239v13" />
    </g>
    <g v-else-if="scene === 'travel'" class="scene-object">
      <rect
        class="art-fill"
        x="173"
        y="94"
        width="154"
        height="235"
        rx="24"
        transform="rotate(9 250 211)"
      />
      <rect
        class="art-surface"
        x="189"
        y="111"
        width="122"
        height="199"
        rx="13"
        transform="rotate(9 250 211)"
      />
      <path class="art-stroke" d="m229 252 52-102-9 61 26 10-69 31Z" />
      <path
        class="art-accent"
        d="M372 84a32 32 0 0 1 32 32c0 24-32 54-32 54s-32-30-32-54a32 32 0 0 1 32-32Z"
      />
      <circle class="art-surface" cx="372" cy="116" r="11" />
      <path
        class="art-stroke art-dashed"
        d="M130 148c-96 96-21 180 92 155m98-9c91-14 130-91 81-118"
      />
    </g>
    <g v-else-if="scene === 'devices'" class="scene-object">
      <rect class="art-fill" x="100" y="106" width="267" height="177" rx="17" />
      <rect class="art-surface" x="114" y="120" width="239" height="148" rx="7" />
      <path class="art-stroke" d="M233 283v30m-42 6h84" />
      <rect
        class="art-accent"
        x="320"
        y="184"
        width="83"
        height="143"
        rx="15"
        transform="rotate(8 361 255)"
      />
      <rect
        class="art-surface"
        x="331"
        y="198"
        width="61"
        height="111"
        rx="7"
        transform="rotate(8 361 255)"
      />
      <circle class="art-accent" cx="232" cy="190" r="34" />
      <path class="art-light-stroke" d="m217 190 10 10 22-24" />
      <path class="art-stroke" d="m346 252 9 9 18-22" />
    </g>
    <g v-else-if="scene === 'lock'" class="scene-object">
      <rect
        class="art-fill"
        x="181"
        y="157"
        width="150"
        height="148"
        rx="28"
        transform="rotate(-8 256 230)"
      />
      <path class="art-stroke art-lock-loop" d="M207 161v-34a49 49 0 0 1 98 0v34" />
      <circle class="art-accent" cx="256" cy="223" r="16" />
      <path class="art-stroke" d="M256 236v26" />
      <path class="art-stroke" d="m116 208 14 14 28-33m216-81 14 14 28-33" />
    </g>
    <g v-else-if="scene === 'speed'" class="scene-object">
      <circle class="art-surface" cx="260" cy="198" r="111" />
      <path class="art-stroke" d="M171 232a96 96 0 1 1 178 0" />
      <path class="art-accent" d="m270 97-61 109h48l-7 97 70-123h-53z" />
      <path class="art-stroke" d="m91 167 35 1m258 80 37 1M123 280l24-14m218-144 26-17" />
    </g>
    <g v-else class="scene-object">
      <path
        class="art-stroke art-dashed"
        d="m151 132 221 22-82 151-139-173 139 173-54-225 136 74"
      />
      <circle class="art-fill" cx="151" cy="132" r="33" />
      <circle class="art-accent" cx="372" cy="154" r="33" />
      <circle class="art-fill" cx="290" cy="305" r="33" />
      <circle class="art-accent" cx="236" cy="80" r="21" />
      <path class="art-light-stroke" d="m138 133 9 9 18-21m194 22 9 9 18-21m-109 163 9 9 18-21" />
    </g>
    <path class="art-stroke scene-spark" d="M413 274v24m-12-12h24M113 87v18m-9-9h18" />
  </svg>
</template>
