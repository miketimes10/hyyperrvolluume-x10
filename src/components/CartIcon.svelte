<script lang="ts">
  import { onMount } from "svelte";
  import { initCart, cart, isCartDrawerOpen } from "../stores/cart";

  onMount(() => {
    initCart();
  });

  function openCart() {
    isCartDrawerOpen.set(true);
  }
</script>

<div>
  <button class="relative" onclick={() => openCart()}>
    <span class="sr-only">Open your cart</span>
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M5.85425 11.8379C6.83715 11.8346 7.64716 12.6079 7.69019 13.5898C7.73433 14.6005 6.95089 15.4557 5.94019 15.5H5.89624C4.92567 15.4832 4.13661 14.7121 4.09741 13.7422C4.05661 12.7313 4.84336 11.8787 5.85425 11.8379ZM12.1785 11.8359C13.189 11.838 14.0075 12.6574 14.0085 13.668V13.6699C14.0075 14.6816 13.1863 15.501 12.1746 15.5C11.1629 15.4989 10.3435 14.6777 10.3445 13.666C10.3456 12.6544 11.1668 11.835 12.1785 11.8359ZM2.3894 0.5C3.18198 0.500242 3.85356 1.08426 3.96362 1.86914L4.14038 3.05078H15.2947C15.3392 3.05086 15.3838 3.05501 15.4275 3.06348C15.8106 3.13761 16.0611 3.50851 15.9871 3.8916L14.8367 9.62402C14.6511 10.5289 13.8541 11.178 12.9304 11.1768H5.57983C4.6206 11.1735 3.80523 10.4749 3.65601 9.52734L2.56812 2.06836C2.5572 1.9793 2.48109 1.91243 2.39136 1.91309H0.953857C0.563733 1.91309 0.247059 1.5971 0.246826 1.20703C0.246826 0.816763 0.563589 0.5 0.953857 0.5H2.3894Z" fill="white"/>
    </svg>
    {#if $cart && $cart.totalQuantity > 0}
      <div
        class="absolute top-[-9px] right-[-12px] bg-red-500 text-white text-[12px] rounded-full"
      >
        <span class="w-4 h-4 flex justify-center text-center items-center">
          {$cart.totalQuantity}
        </span>
      </div>
    {/if}
  </button>
</div>
