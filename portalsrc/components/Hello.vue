<template>
    <div class="hello">HELLO WORLD</div>
</template>

<!--
Styles must be scoped. Plugins render into the portal's own DOM, so unscoped rules
apply to the entire portal, not just this component.
-->
<style scoped>
/* placeholder rule to show that scoped CSS loads, replace as needed */
.hello {
    background-color: navy;
    color: red;
}
</style>