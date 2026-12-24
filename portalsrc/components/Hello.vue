<template>
    <div class="hello">HELLO WORLD</div>
</template>

<!--
Styles must be scoped. Plugins render into the portal's own DOM, so unscoped rules
apply to the entire portal, not just this component.
-->
<style scoped>
.hello {
    /* generally widgets will have an 8px radius */
    padding: 8px;
    border-radius: 8px;
    background-color: #333;
    color: red;
}
</style>